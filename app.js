// Real RAG in the browser: read a PDF, split it, turn passages into numbers,
// store them in a vector database, search, and build the message for a model.
// Everything runs on the visitor's device.
import * as pdfjs from './vendor/pdf.min.mjs';
import { create, insertMultiple, search } from './vendor/orama.min.js';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;

const MODEL = 'Xenova/all-MiniLM-L6-v2';   // a small, widely used model that turns text into 384 numbers
const PDF_URL = 'kettlewick-handbook.pdf';
const $ = (id) => document.getElementById(id);
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const state = { pages: [], passages: [], db: null, embedder: null, embedderReady: null };

const EXPECTED = [
  { test: /blender|45 days|money back/i, text: 'Store credit, minus 10% of the price — not money back. Day 45 falls in the "day 31 to day 60" band of Section 1.' },
  { test: /smashed|parcel/i, text: 'A free replacement, if they report it within 14 days of delivery with a photo. If the item cost less than $100 they do not send the broken one back (Section 6).' },
  { test: /gift card/i, text: 'A good answer is "the handbook does not say." Nothing in the document mentions gift cards. A weak answer invents a policy.' },
];

// ---------- getting ready: load the model that turns text into numbers ----------
function loadEmbedder() {
  if (state.embedderReady) return state.embedderReady;
  state.embedderReady = (async () => {
    const { pipeline, env } = await import('./vendor/transformers.bundle.min.js');
    env.allowLocalModels = true;                       // use ./models/ if the files were copied into the site
    env.localModelPath = './models/';                   // must be a relative path, or the library skips it
    env.allowRemoteModels = true;                      // otherwise fetch them from huggingface.co
    env.backends.onnx.wasm.wasmPaths = new URL('./vendor/', import.meta.url).href;
    env.backends.onnx.wasm.numThreads = 1;
    const seen = {};
    state.embedder = await pipeline('feature-extraction', MODEL, {
      dtype: 'q8',
      progress_callback: (p) => {
        if (p.status === 'progress' && p.total) {
          seen[p.file] = [p.loaded, p.total];
          const [l, t] = Object.values(seen).reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
          $('readyBar').style.width = Math.round((100 * l) / t) + '%';
        }
      },
    });
    await state.embedder(['warm up'], { pooling: 'mean', normalize: true });
    $('readyBar').style.width = '100%';
    $('readyText').innerHTML = '<b>Ready.</b> The lab is loaded on this device. Work through the five steps.';
  })().catch((e) => {
    $('readyText').innerHTML = '<span class="weak"><b>The lab could not finish loading.</b> Check your connection and reload the page. (' + esc(String(e.message || e)) + ')</span>';
    state.embedderReady = null;
    throw e;
  });
  return state.embedderReady;
}
async function embed(texts) {
  await loadEmbedder();
  const out = await state.embedder(texts, { pooling: 'mean', normalize: true });
  return out.tolist();
}

// ---------- step 1: read the PDF ----------
async function readPdf() {
  const doc = await pdfjs.getDocument({ url: new URL(PDF_URL, import.meta.url).href }).promise;
  const pages = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const content = await page.getTextContent();
    let text = '';
    for (const item of content.items) text += item.str + (item.hasEOL ? '\n' : '');
    pages.push({ page: n, text: text.replace(/[ \t]+/g, ' ').trim() });
  }
  return pages;
}

// ---------- step 2: split into passages (one per section heading) ----------
function splitIntoPassages(pages) {
  const passages = [];
  for (const { page, text } of pages) {
    for (const piece of text.split(/(?=Section \d+: )/)) {
      const m = piece.match(/^(Section \d+: [^\n]+)\n([\s\S]+)$/);
      if (!m) continue;                                 // the title and the note at the top of page 1
      passages.push({ title: m[1].trim(), text: m[2].replace(/\s*\n\s*/g, ' ').trim(), page });
    }
  }
  return passages;
}

// ---------- step 3: numbers + vector database ----------
async function store(passages) {
  const vectors = await embed(passages.map((p) => p.title + '. ' + p.text));
  const db = create({ schema: { title: 'string', text: 'string', page: 'number', embedding: 'vector[' + vectors[0].length + ']' } });
  await insertMultiple(db, passages.map((p, i) => ({ ...p, embedding: vectors[i] })));
  return { db, vectors };
}

// ---------- step 4: search ----------
async function findClosest(question) {
  const [qv] = await embed([question]);
  const res = await search(state.db, { mode: 'vector', vector: { value: qv, property: 'embedding' }, similarity: 0, limit: 3 });
  return res.hits.map((h) => ({ ...h.document, score: h.score }));
}

const STOP = new Set('a an and are as at be but by can do for from get had has have how i if in is it me my no not now of on or our so that the their they this to turned up was we what when where which who will with you your'.split(' '));
const words = (s) => new Set(s.toLowerCase().match(/[a-z0-9]+/g).filter((w) => !STOP.has(w) && w.length > 2));
function sharedWords(question, passage) {
  const q = words(question), p = words(passage);
  return [...q].filter((w) => p.has(w));
}
function grade(score) { return score >= 0.45 ? ['Strong match', 'strong', '#2E7D32'] : score >= 0.3 ? ['Fair match', 'fair', '#C98A00'] : ['Weak match', 'weak', '#C00000']; }

function buildPrompt(question, hits) {
  return 'Answer the customer\'s question using only the handbook passages below. ' +
    'If the passages do not contain the answer, say that the handbook does not say. Name the section you used.\n\n' +
    'Handbook passages:\n' + hits.map((h) => '[' + h.title + ', page ' + h.page + '] ' + h.text).join('\n\n') +
    '\n\nCustomer\'s question: ' + question;
}

// ---------- wiring ----------
function unlock(n) { $('s' + n).classList.remove('locked'); const b = $('b' + n); if (b) b.disabled = false; }
function fail(n, e) { $('o' + n).innerHTML = '<div class="err">That step did not work: ' + esc(String(e.message || e)) + '. Reload the page and try again.</div>'; }
async function run(n, btn, fn) {
  const label = btn.textContent; btn.disabled = true; btn.textContent = 'Working…';
  try { await fn(); } catch (e) { console.error(e); fail(n, e); }
  btn.textContent = label; btn.disabled = false;
}

$('b1').onclick = () => run(1, $('b1'), async () => {
  state.pages = await readPdf();
  const total = state.pages.reduce((a, p) => a + p.text.split(/\s+/).length, 0);
  $('o1').innerHTML = '<div class="fact">Read ' + state.pages.length + ' pages: about ' + total + ' words of plain text.</div>' +
    '<details><summary>See the text it pulled out of page 1</summary><div class="box">' + esc(state.pages[0].text) + '</div></details>';
  unlock(2);
});

$('b2').onclick = () => run(2, $('b2'), async () => {
  state.passages = splitIntoPassages(state.pages);
  const avg = Math.round(state.passages.reduce((a, p) => a + p.text.split(/\s+/).length, 0) / state.passages.length);
  $('o2').innerHTML = '<div class="fact">' + state.passages.length + ' passages, about ' + avg + ' words each.</div>' +
    '<details><summary>See all ' + state.passages.length + ' passages</summary>' +
    state.passages.map((p) => '<div class="box"><b>' + esc(p.title) + '</b> (page ' + p.page + ')\n' + esc(p.text) + '</div>').join('') + '</details>';
  unlock(3);
});

$('b3').onclick = () => run(3, $('b3'), async () => {
  $('o3').innerHTML = '<div class="box">Working… if the lab is still loading at the top of the page, this waits for it.</div>';
  const t0 = performance.now();
  const { db, vectors } = await store(state.passages);
  state.db = db;
  const secs = ((performance.now() - t0) / 1000).toFixed(1);
  $('o3').innerHTML = '<div class="fact">Stored ' + vectors.length + ' passages in the vector database. Each one is now ' + vectors[0].length + ' numbers. (' + secs + ' seconds)</div>' +
    '<details open><summary>What "' + esc(state.passages[0].title) + '" looks like to the database</summary><div class="box mono">' +
    vectors[0].slice(0, 12).map((x) => x.toFixed(3)).join(', ') + ', … and ' + (vectors[0].length - 12) + ' more</div></details>';
  unlock(4);
});

for (const chip of document.querySelectorAll('.chips button')) chip.onclick = () => { $('q').value = chip.dataset.q; if (!$('b4').disabled) $('b4').click(); };
$('q').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !$('b4').disabled) $('b4').click(); });

$('b4').onclick = () => run(4, $('b4'), async () => {
  const question = $('q').value.trim();
  if (!question) return;
  const hits = await findClosest(question);
  const top = hits[0];
  let note;
  if (top.score < 0.3) {
    note = '<div class="note warn">The database always returns its three closest passages — even when none of them is about your question. Weak matches like these are how a RAG system ends up answering from the wrong text.</div>';
  } else if (top.score < 0.45) {
    note = '<div class="note warn">No strong match. The database returns its three closest passages whether or not any of them answers your question — so read the top one before you trust it.</div>';
  } else {
    const shared = sharedWords(question, top.title + ' ' + top.text);
    note = shared.length === 0
      ? '<div class="note">Your question and the top passage share no key words. It matched on meaning, not on matching words.</div>'
      : '<div class="note">Words your question shares with the top passage: ' + shared.map(esc).join(', ') + '. The match is on meaning, so it does not depend on them.</div>';
  }
  $('o4').innerHTML = hits.map((h, i) => {
    const [label, cls, color] = grade(h.score);
    return '<div class="hit"><div class="head"><span>' + (i + 1) + '. ' + esc(h.title) + ' <span style="font-weight:400;color:#5b6470">· page ' + h.page + '</span></span>' +
      '<span class="score ' + cls + '">' + label + ' · ' + h.score.toFixed(2) + '</span></div>' +
      '<div class="meter"><i style="width:' + Math.max(3, Math.round(h.score * 100)) + '%;background:' + color + '"></i></div>' +
      '<div style="font-size:15px">' + esc(h.text) + '</div></div>';
  }).join('') + note;

  const exp = EXPECTED.find((x) => x.test.test(question));
  $('o5').innerHTML = '<textarea id="prompt" readonly></textarea>' +
    '<div style="margin-top:8px"><button id="copy">Copy this message</button></div>' +
    '<p class="what" style="margin-top:10px">Paste it into ChatGPT, Copilot, Gemini or Claude. To see what the passages add, first ask the chatbot the bare question on its own: it has never heard of Kettlewick, so it can only guess.</p>' +
    (exp ? '<details><summary>No chatbot? See the expected answer</summary><div class="box">' + esc(exp.text) + '</div></details>' : '') +
    '<div class="note">That is all RAG is: find the right passages, hand them over, then ask. The model only sees what the search found.</div>';
  $('prompt').value = buildPrompt(question, hits);
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText($('prompt').value); } catch { $('prompt').select(); document.execCommand('copy'); }
    $('copy').textContent = 'Copied';
    setTimeout(() => { $('copy').textContent = 'Copy this message'; }, 1500);
  };
  $('s5').classList.remove('locked');
});

loadEmbedder().catch(() => {});
