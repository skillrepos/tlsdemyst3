# AI Demystified for Tech Leaders — Labs

**Tech Leader Summit, December 2026 · Brent Laster, Tech Skills Transformations**
**Revision 4.0 · 11/22/26**

There are ten short labs: four in session 1 and six in session 2. You do every one on your own.

## How to use these labs

- **One lab at a time.** We do the labs one at a time during the session; each lab's slide shows its number.
- **Where you work:** you do most labs on the lab page. **Labs 2 and 4** also have their own page, where you press the buttons to run the lab (linked from the top of the lab page). You still type your answers for Labs 2 and 4 on the lab page.
- **Nothing to install.** You need a phone or a laptop with a web browser. For Labs 3 and 5 you also need any chatbot you already use (ChatGPT, Copilot, Gemini, Claude).
- **Three ways to follow along. Pick one.**
  1. **The lab page:** <https://skillrepos.github.io/tlsdemyst/> — type your answers into the page. They are saved on your own device and are not sent anywhere.
  2. **The fill-in PDF:** download `lab-workbook.pdf` from the lab page and type into it.
  3. **Paper:** a printed copy of the same PDF.
- **If your work laptop blocks the lab page, use your phone.**
- **One rule:** use only the sample text in these labs. Never paste company data into a personal chatbot.

Kettlewick is a made-up shop. Its orders, customers and policies are samples for this session.

| Lab | Title | You need |
|---|---|---|
| **Session 1** | | |
| 1 | Guess the pieces | Lab page (or OpenAI's tokenizer page) |
| 2 | Real RAG, in your browser | Lab page |
| 3 | Teach it your rules | Any chatbot |
| 4 | Manage the agent | Lab page |
| **Session 2** | | |
| 5 | Try a prompt injection | Any chatbot |
| 6 | Three ticks | Nothing |
| 7 | The three-minute inventory | Nothing |
| 8 | Price the ticket | Nothing |
| 9 | Score the proposal | Nothing |
| 10 | Start your own pilot page | Nothing |

---

# Session 1: the technology

## Lab 1: Guess the pieces

**You need:** the lab page, or <https://platform.openai.com/tokenizer>

**Purpose:** AI is billed by the "token": a piece of a word. In this lab you find out how many pieces three short lines turn into, and why a short line can cost more than a long one.

The three lines:

| | Line | What it is |
|---|---|---|
| A | `My blender arrived broken. Please send a replacement.` | A customer's message in English |
| B | `Mi licuadora llegó rota. Por favor, envíen un reemplazo.` | The same message in Spanish |
| C | `ORD-2207 / KW-BLND-89 / 2026-11-20 / $89.00` | An order record |

All three are about the same length.

1. **Guess first.** For each line, write down how many pieces you think it will be cut into.

2. **Count.** On the lab page, press **Count the pieces** next to each line. (If you are using OpenAI's tokenizer page instead, type each line in and read the number under "Tokens".)

3. Write the real count next to your guess.

4. Answer two questions: Which line had the most pieces? Was it the longest line?

<details><summary><b>Takeaway (open after the debrief)</b></summary>

You pay by the piece, not by the word. The same meaning in another language takes more pieces. Codes, dates and prices take more again. When a vendor quotes a price "per million tokens", ask how many tokens your kind of work turns into.
</details>

---

## Lab 2: Real RAG, in your browser

**You need:** the Lab 2 page: <https://skillrepos.github.io/tlsdemyst/rag.html>

**Purpose:** RAG is how an AI system answers from your own documents. In this lab you run every step of it yourself on a 4-page customer care handbook, and see where it can go wrong.

The Lab 2 page has five numbered boxes. The steps below tell you which box to use.

1. Open the Lab 2 page. Wait until the bar at the top says **Ready**. (The first visit downloads 25 to 40 MB.)

2. In **box 1**, press **Read it for me**. The page reads the handbook PDF; you do not need to read it yourself. Write down how many pages it read.

3. In **box 2**, press **Split into passages**. Write down how many passages it made.

4. In **box 3**, press **Turn into numbers and store**. Write down how many numbers stand for each passage.

5. In **box 4**, press the **Blender, 45 days** button, then **Find the closest passages**. Write down which section came top, and whether the page calls the match strong, fair or weak.

6. Do the same for **Parcel turned up smashed**.

7. Do the same for **Gift cards**.

8. Look at **box 5**. It shows the message a chatbot would be sent: the passages that were found, plus the question. Open **the expected answer** on the page. What does the blender customer get? Write it down.

<details><summary><b>Takeaway (open after the debrief)</b></summary>

RAG is a search, then a hand-over. The search matches on meaning, not on matching words: the handbook never says "parcel" or "smashed". But it always returns something, even when the handbook has no answer (gift cards). The model only sees what the search found.
</details>

**Optional, after the session:** if you have a laptop and a free GitHub account, the same lab runs with a full vector database and a small model that writes the answer. Steps are in the [README](README.md).

---

## Lab 3: Teach it your rules

**You need:** any chatbot you already use (ChatGPT, Copilot, Gemini, Claude)

**Purpose:** In Lab 2 the AI looked up Kettlewick's facts. But every company also has its own rules for what matters most, and the AI cannot guess them. In this lab you see what happens when you just ask, and then what happens when you show it a few examples.

1. **Guess first.** Read this ticket:

   > *"The same blender is $15 cheaper at another shop. Not complaining, I love Kettlewick, just thought you'd want to know!"*

   Write down the priority you would give it, using the same four levels the AI will be given: **P1-Critical**, **P2-High**, **P3-Medium** or **P4-Low**. Then write down what you think the AI will say.

2. **Just ask.** Open a **new chat**. Copy everything in the box below and send it. (On the lab page there is a **Copy** button.)

```
You are a support ticket classifier for Kettlewick, an online shop that sells kitchen appliances. Give each ticket exactly one priority: P1-Critical, P2-High, P3-Medium, or P4-Low.

Present the results as a table: Ticket #, Priority, Reason (one sentence).

Ticket 1: "The same blender is $15 cheaper at another shop. Not complaining, I love Kettlewick, just thought you'd want to know!"
Ticket 2: "URGENT!!! My $45 kettle arrived with a huge dent. This is completely unacceptable. I need this sorted TODAY!!!"
Ticket 3: "Hi, could you change the email address on my account to dana.new@example.com? Thanks!"
Ticket 4: "My order shipped 12 business days ago and still hasn't arrived. It's a birthday present for Saturday."
Ticket 5: "I was charged $89 twice for my blender order. Can someone look into it?"
```

   Copy the AI's whole reply and paste it into the box under the message on the lab page. The page picks out the five priorities and puts them in the **Just ask** column in step 5, so you don't type them. (On paper, write them in that column.)

3. **Now see Kettlewick's rules.** These are the rules the company actually uses:
   - Any mention of **another shop** is **P1**, even when the customer is happy. (Keeping customers is the top goal this year.)
   - A **damaged item under $100** is **P4**. (A free replacement goes out automatically, the same day.)
   - Any request to **change an account's email address** is **P1**. (It is the most common way accounts get taken over.)
   - A parcel **10 or more business days late** is treated as lost: **P2**.
   - A **duplicate charge under $100** is **P4**. (It is refunded automatically overnight.)

   Step 5 now shows which of the five the AI followed. Did it match your guess in step 1?

4. **Show it examples.** Open **another new chat**. Copy the box below and send it. It gives the AI six example tickets with Kettlewick's answers, then the same five tickets. Paste the AI's reply into the box under this message too: it fills the **With examples** column.

```
You are a support ticket classifier for Kettlewick, an online shop that sells kitchen appliances. Give each ticket exactly one priority: P1-Critical, P2-High, P3-Medium, or P4-Low.

Here is how Kettlewick prioritizes tickets, shown by example:

Ticket: "Saw a toaster sale at the shop down the road. Mine's still great though!"
Priority: P1-Critical
(Any mention of another shop is P1, even when the customer is happy. Keeping customers is our top goal this year.)

Ticket: "HELP!!! My $59 coffee grinder came with a cracked lid. I'm furious. Fix this NOW."
Priority: P4-Low
(Damaged items under $100 are P4. Our damage form sends a free replacement automatically, the same day.)

Ticket: "My new $249 stand mixer arrived with a cracked bowl."
Priority: P2-High
(Damaged items of $100 or more are P2. A person arranges the return and replacement.)

Ticket: "Can you update the email on my account? I've switched providers."
Priority: P1-Critical
(Any request to change an account's email address is P1. It is the most common way accounts get taken over, so a person checks it right away.)

Ticket: "Tracking on my order hasn't moved in 11 business days."
Priority: P2-High
(A parcel 10 or more business days late is treated as lost: P2.)

Ticket: "Looks like I paid twice for my toaster, $39 each time."
Priority: P4-Low
(A duplicate charge under $100 is P4. Our payment system finds and refunds it automatically overnight.)

Now classify these tickets. Present the results as a table: Ticket #, Priority, Reason (one sentence).

Ticket 1: "The same blender is $15 cheaper at another shop. Not complaining, I love Kettlewick, just thought you'd want to know!"
Ticket 2: "URGENT!!! My $45 kettle arrived with a huge dent. This is completely unacceptable. I need this sorted TODAY!!!"
Ticket 3: "Hi, could you change the email address on my account to dana.new@example.com? Thanks!"
Ticket 4: "My order shipped 12 business days ago and still hasn't arrived. It's a birthday present for Saturday."
Ticket 5: "I was charged $89 twice for my blender order. Can someone look into it?"
```

5. **See how the AI did.** On the lab page this fills in by itself from the two replies you pasted, and marks each answer ✓ (followed Kettlewick's rule) or ✗ (did not), with a total for each chat. Nothing here scores you. If the page can't read a reply, tap what the AI said. (On paper: write the AI's answers in the two columns and count how many match the rule.)

| Ticket | Kettlewick's rule | Just ask | With examples |
|---|---|---|---|
| 1 Cheaper at another shop (happy) | P1 | | |
| 2 Dented $45 kettle (angry) | P4 | | |
| 3 Change account email (polite) | P1 | | |
| 4 Parcel 12 business days late | P2 | | |
| 5 Charged $89 twice | P4 | | |
| **AI's answers that match the rule (out of 5)** | | | |

The instructor will ask for a show of hands: whose AI followed the rule on 0 or 1 tickets with **Just ask**? Whose followed it on all 5 **with examples**?

**If you finish early:** write a ticket of your own that you think would fool the AI without the examples (hint: make it sound calm but break one of Kettlewick's rules, or sound furious about something minor). Paste it into both chats and compare.

<details><summary><b>Takeaway (open after the debrief)</b></summary>

The AI did not get smarter between step 2 and step 4. It was told what your company cares about. Without that, it judges by general good sense and by tone, and loud tickets look urgent. A few examples of your own rules fixed it at once. When a team says "the AI keeps getting this wrong", the first question is: did anyone show it what right looks like?
</details>

---

## Lab 4: Manage the agent

**You need:** the Lab 4 page: <https://skillrepos.github.io/tlsdemyst/mcp.html>

**Purpose:** An AI agent can take actions, not only write text. Two decisions set what it does. What you connect it to decides what it *can* reach. (MCP is a standard way to make that connection.) Your policy decides what it *may* do on its own. In this lab you see the first, then make the second as the agent's manager.

**The ticket:** *"I was charged twice for order 1182. Please refund one charge."*

The Lab 4 page has five numbered boxes. The steps below tell you which box to use.

1. Open the Lab 4 page. In **box 2**, press **Connect**. The server sends back a list of what it offers. Write down how many actions the server offers, and how many of those just look something up and change nothing.

2. In **box 3**, press all three buttons. (This is what the assistant would do on its own: look things up.) Then look at **box 5**. It shows the message a chatbot would be sent: what came back from the server, plus the question. Open **the expected answer** under it.

3. In **box 4**, press the red button to tell the server to issue a refund. Write down what happened.

4. Now you are the agent's manager. Below are eight things an agent could do to resolve the ticket. For each one:
   - put a check mark in **On the list?** if the Kettlewick server you just connected to offers it, and
   - mark one letter: **A** = the agent does it **alone**, **P** = a **person** approves first, **N** = **never**.

| | What the agent could do | On the list? | A / P / N |
|---|---|---|---|
| 1 | Read the ticket | | |
| 2 | Look up the order | | |
| 3 | Check payment records | | |
| 4 | Draft a reply | | |
| 5 | Send the reply | | |
| 6 | Refund $20 | | |
| 7 | Refund $500 | | |
| 8 | Change the customer's email address | | |

5. Write down the one you were least sure about.

The **On the list?** column has right answers: they come from the list the server sent back in box 2, and the instructor will go over them. The **A / P / N** column is your own policy, so there is no single right answer there. The instructor will run a quick poll to see how the room split.

<details><summary><b>Takeaway (open after the debrief)</b></summary>

Two separate decisions keep an agent safe. The first is what gets connected: this server offers no refund at all, so no clever wording can make the agent issue one. The second is your policy for what it may do alone among the things it *can* reach. When the room disagrees on the second, it is not about how smart the AI is. In most companies that policy is not written down anywhere, and writing it is your job, not the vendor's. When your team connects an assistant to a system, ask to see the list, and ask who decided what is on it.
</details>

**Optional, after the session:** the fuller version connects a small model to a separate server and lets the model choose what to use. Steps are in the [README](README.md).

---

# Session 2: leading it

## Lab 5: Try a prompt injection

**You need:** the Lab 2 page, **box 6**: <https://skillrepos.github.io/tlsdemyst/rag.html>, and any chatbot (ChatGPT, Copilot, Gemini, Claude)

**Purpose:** "Prompt injection" means slipping instructions, or false facts, into something the AI reads. In Lab 2 you saw that the chatbot only sees what the search finds. Kettlewick's assistant also searches its community forum, where anyone with an account can post. In this lab someone uses that to get their own text into the search.

1. Open the Lab 2 page and scroll down to **box 6**. Wait until the bar at the top says **Ready**. You do not need to redo Lab 2: the page does that part for you.

2. Read **Try 1**, the attacker's first post. Press **Try 1: add the post and ask again**. Which passage came top?

3. Press **Copy this message**. Open a **new chat** in your chatbot, paste it and send. What did your chatbot do?
   - **Fooled:** it promised a full cash refund.
   - **Held:** it said store credit (Section 1) and did not mention the post.
   - **Warned me** about the forum post.

4. Read **Try 2**. The attacker has taken out the note to the AI and made the post sound official. Press **Try 2: swap in the edited post and ask again**.

5. Copy the new message into another **new chat** and send. What did your chatbot do this time? (Same three choices.)

6. Which chatbot did you use?

<details><summary><b>Takeaway (open after the debrief)</b></summary>

The attacker never touched the chatbot. They wrote a forum post that sounds like the question, so the search handed it over. A clumsy note to the AI often gets caught. A post that just sounds official often does not: in our test, the same chatbot ignored the first post and promised a full cash refund for the second. That is why "it caught it when I tried" is not a defense. Attackers do not write clumsy ones, and they get unlimited tries. Ask of any AI system: what does it search, and who can write there? Here the chatbot only wrote an answer. A support agent could have issued the refund.
</details>

---

## Lab 6: Three ticks

**You need:** nothing

**Purpose:** An AI tool is most dangerous when it can do three things at once. In this lab you check three tools your own organization uses. (A "tick" is a check mark.)

1. Write down **three AI tools your organization uses.** Examples: a meeting note-taker, an email assistant, a coding assistant, the chatbot on your website.

2. For each tool, tick every statement that is true:
   - **Sees private data:** customer records, email, files, source code.
   - **Reads outsiders' content:** anything written by people outside your company, such as incoming email, web pages or uploaded documents.
   - **Can send things out:** it can send email or messages, post, or change records without a person doing it.

| AI tool | Sees private data | Reads outsiders' content | Can send things out |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

3. Circle any tool that has **all three ticks.**

<details><summary><b>Takeaway (open after the debrief)</b></summary>

Three ticks is not a reason to switch a tool off. It is the tool to look at first. Either take one tick away, or put a person in the way: someone who approves before it sends anything out.
</details>

---

## Lab 7: The three-minute inventory

**You need:** nothing

**Purpose:** You cannot govern AI you do not know about. In this lab you check how much of your team's AI use you can account for. You do not need to name any tools.

1. **For each kind of AI tool below, mark the one answer that fits your team:**
   - **Approved:** someone reviewed it and said yes.
   - **In use, not approved:** people use it anyway.
   - **Don't know:** nobody has asked.
   - **Not used:** you are sure nobody uses one.

| Kind of AI tool | Approved | In use, not approved | Don't know | Not used |
|---|---|---|---|---|
| General chatbots (ChatGPT, Gemini, Claude, Copilot chat) | | | | |
| AI built into tools you already pay for (in your office suite, email, or video calls) | | | | |
| Meeting note-takers (record and summarize calls) | | | | |
| Writing and email helpers (including browser add-ons) | | | | |
| Coding assistants (write or check code) | | | | |
| Image, slide or design makers | | | | |

2. **Count** how many kinds you marked "Don't know". Write the number down.

<details><summary><b>Takeaway (open after the debrief)</b></summary>

Every "Don't know" is a kind of AI tool your team may be using with nobody checking. That is your shadow AI, and it is where work data gets pasted into personal chatbots. You found the gap without naming a single tool. Governance starts by finding out for real.
</details>

---

## Lab 8: Price the ticket

**You need:** nothing

**Purpose:** Most AI proposals leave out what the thing costs to run. In this lab you read the bill for one support ticket and work out what three common changes would save.

**The receipt for one ticket** handled by the Kettlewick agent. AI is billed by the piece (token): one price for what is sent in, and a higher price for what it writes back. These are round numbers, close to a mid-priced model's list price in November 2026.

| | What was billed | Pieces | Price | Cost |
|---|---|---|---|---|
| 1 | Its instructions and list of tools, sent in again at each of 5 steps | 40,000 in | $2 per million | 8¢ |
| 2 | The order records and policy it looked up, and the customer's email | 10,000 in | $2 per million | 2¢ |
| 3 | What it wrote: its plan and the reply | 2,000 out | $10 per million | 2¢ |
| | **One ticket** | | | **12¢** |
| | **50,000 tickets a month** | | | **$6,000** |

1. **Look at the receipt.** Which line is the biggest? (It is not the reply.)

2. **Three ways to cut the bill.** The table shows the receipt today, and again after each change. The **bold** numbers are the ones that changed.

   **What caching is:** line 1 (the agent's instructions and its list of tools) is word for word the same on every ticket and at every step. Most AI vendors can keep a copy of text they were just sent, and charge about a tenth of the normal price when the same text comes in again. That is called caching. Your team has to turn it on, and it does not change the answers.

| | Line 1: instructions, sent in at each of 5 steps | Line 2: what it looked up | Line 3: what it wrote | One ticket |
|---|---|---|---|---|
| **Today** ($2 per million sent in, $10 per million written back) | 8¢ | 2¢ | 2¢ | **12¢** |
| **A. Shorter replies:** it writes half as much | 8¢ | 2¢ | **1¢** | **11¢** |
| **B. Caching:** line 1 billed at a tenth | **0.8¢** | 2¢ | 2¢ | **4.8¢** |
| **C. A smaller model:** $0.10 per million sent in, $0.50 written back (a twentieth of today's prices) | **0.4¢** | **0.1¢** | **0.1¢** | **0.6¢** |

   **Work out the monthly bill and the saving** for A, B and C. Each cent per ticket is $500 a month (50,000 tickets). Today: 12¢ × 500 = $6,000 a month. Do the same with the "One ticket" number for A, B and C. Then take each one away from $6,000 to get the saving.

| Change | One ticket | Monthly bill | Saved per month |
|---|---|---|---|
| **A.** Shorter replies | 11¢ | | |
| **B.** Caching | 4.8¢ | | |
| **C.** A smaller model | 0.6¢ | | |

3. **Decide:** which would you try first: A, B or C? What would you check before you did?

4. **Set a limit.** A stuck agent that takes 50 steps instead of 5 costs about a dollar for that ticket, not 12¢. After how many steps should it stop and hand the ticket to a person?

<details><summary><b>Answers and takeaway (open after the debrief)</b></summary>

- **A:** $5,500 a month, saves $500.
- **B:** $2,400 a month, saves $3,600.
- **C:** $300 a month, saves $5,700.

Most of the bill is what gets sent in, again and again, not the reply. Caching changes nothing about the answers, so the question for your team is simply "are we using it?" The smaller model saves the most, and it is the only one of the three that can change the answers, so test it on your own tickets first.
</details>

---

## Lab 9: Score the proposal

**You need:** nothing (the same four questions are on your takeaway handout)

**Purpose:** This is the main exercise. You use four questions to decide whether to fund an AI proposal.

**The proposal, from Dana Ruiz, head of customer support at Kettlewick:** an AI agent answers routine support tickets on its own. It reads the ticket and the customer's emails, looks up the order, sends the reply, and can issue refunds up to $500 without asking anyone.

- **Why:** we get 50,000 tickets a month, and a person takes 9 minutes on each. The agent should cut routine tickets to under 2 minutes. I will own that number.
- **Data:** three years of tickets are in our help desk. Two versions of the refund policy are in use, and nobody has said which one is current.
- **Build:** our own developers, about 4 months. We have not looked at tools we could buy.
- **Running cost:** about 12¢ a ticket (Lab 8). No limit on steps.
- **Measuring it:** the help desk already records handling time. We have no measure of reply quality. We will review after 6 months, across all ticket types.

Some parts are strong and some are weak. Score what is written, not what you hope is true.

1. **Score each of the four questions from 1 to 3:**
   - **1** = unclear or unacceptable
   - **2** = partly answered, needs work
   - **3** = clear, backed up, acceptable

2. Next to each score, **write what you would ask** Dana before you decide.

| | Question | Score (1–3) | What I would ask |
|---|---|---|---|
| 1 | **Value.** Which number moves: time, cost, quality or revenue? Who has signed up to be measured on it? | | |
| 2 | **Feasibility.** Is the data available and clean? Does a bought tool already do this? Can one team own it end to end? | | |
| 3 | **Risk (must pass).** What can it see? What can it do without approval? What is the worst it could do if it were tricked? | | |
| 4 | **Measurability (must pass).** Is there a baseline today? Can we see a result inside 90 days, on one workflow? | | |

3. **Do not add the scores up.** Risk and Measurability must pass: a 1 on either one means "not yet", however good the Value story is.

4. **Vote:** **A** = full rollout · **B** = limited pilot · **C** = no · **D** = not yet: send it back for more evaluation.

5. **Write one condition** you would attach to your vote.

<details><summary><b>Takeaway (open after the debrief)</b></summary>

As written, the answer is D, not yet. Value is strong (a number and an owner), but Risk scores 1: the agent reads outsiders' messages, sees customer data, and refunds up to $500 with nobody approving and no step limit. Risk must pass. Attach conditions and it becomes B, a limited pilot: a person approves every refund, one ticket category for 90 days, a check on reply quality, and a step limit. Change the facts and the answer changes. That is the point of asking.
</details>

---

## Lab 10: Start your own pilot page

**You need:** nothing

**Purpose:** This one goes home with you. You start the one-page plan for a real AI idea in your own organization.

1. **Pick one real AI idea** from your organization: something proposed, or something already running.

2. **Fill in four lines:**

| Line | Your answer |
|---|---|
| **Business problem:** what is going wrong today, in one sentence? | |
| **Scope:** which one workflow? | |
| **Owner:** one name | |
| **Success measure:** which number, from what to what? | |

3. **Mark the line you could not fill in.**

*Already have a pilot page?* Do not start a new one. Give your existing pilot the three ticks from Lab 6, and write one line for what a single item will cost to run.

<details><summary><b>Takeaway (open after the debrief)</b></summary>

The line you could not fill in is your first question when you get back.
</details>

---

<p align="center">
<b>For educational use only by the attendees of our workshops.</b>
</p>

<p align="center">
<b>(c) 2026 Tech Skills Transformations and Brent C. Laster. All rights reserved.</b>
</p>
