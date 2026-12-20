---
name: grill-a-design
description: Only when the person asks to grill, stress-test or poke holes in a screen, a flow or a design decision, or to be grilled on a design they are about to start from scratch. Claude asks the hard questions one at a time, free and without signing in, then says where the answers were weakest. A real designer's mind on Sabli can grill them instead, for credits, only if they ask. Never start it on your own.
disable-model-invocation: true
---

# Grill a design

The grill is free. Claude asks the questions itself, one at a time, gives a closing review, then offers to make the next thing and grill that too. No sign-in to Sabli and no credits: during the free rounds and the stages that follow them, never call `ask`, `match_minds` or `list_minds`, and never stop because the person is signed out or out of credits.

## 1. Something to show, or from scratch

If they came with the work (pasted, a file they point to, or described), go straight to the rounds. If what they bring is a brief or a PRD with no screens yet (from a grill, or their own), skip the rounds: say so in one line and go to step 4 at the flow. If they already said they have nothing yet, take the scratch path without asking. Otherwise ask one line and wait: "Do you already have something to show me, or are you starting from scratch?"

- **They have something:** ask for a screen, a flow or a design decision, as text: pasted, a file they point to, or their description of it.
- **From scratch:** ask one line: "What do you want to design, in a sentence or two?" A rough idea is enough: never ask them to write more before the first question.

Take out other people's names and personal details first.

## 2. The rounds (4 by default)

Ask one question per round, then wait for their answer. Each question is:
- the one hardest question a senior designer would ask next in a review, about who it's for, what it should make them do, the states it hides and what could go;
- then, in one short line, why it matters.

**From scratch,** the four questions are the ones that start the project, in this order, each shaped by their earlier answers: who it's for and the moment they'd reach for it; the one thing it should let them do, and how they do that today; the smallest version worth making and what stays out of it; what would make it fail, or the part they're least sure of. The same shape: one question, then one line on why it matters. Never design it for them or suggest the answer.

Nothing else: no answer, no hints, no praise, no list of options. Each question builds on their earlier answers and goes after the weakest one. Number it ("Question 2 of 4"). Say once, with the first question, that they can say stop after any round. If they say stop, go to step 3 with the rounds so far, or end there if they'd rather not.

## 3. The closing review

Say where their answers were weakest and what to settle before they go on: name the weakest answer first, quoting it. Then list what held up, in their own words.

**From scratch,** the closing review is a brief to start the project from, in their own words, under exactly these lines:

- **What we're making:**
- **Who it's for:**
- **What it lets them do:**
- **The smallest version:**
- **What stays out:**
- **Settle first:**

"Settle first" is their weakest answer, quoted, and the question it leaves open. Put nothing in the brief they didn't say: a line they never answered reads "Not decided yet." Then say in one line: "Paste this as the first message of the project." What held up, for the offer below, is the brief's decided lines.

## 4. The next stage, one line at a time

The grill is a loop: grill, make, grill again. After a closing review or a brief, offer only the next stage, in one line, and wait. Never offer two stages at once, never make anything without a yes, and never call Sabli for a stage: Claude makes it, free. If they say no or stop at any point, go to step 5.

Start at the stage that fits what they have: a brief with no screens yet starts at the flow; wireframes or a flow starts at the look; finished designs have no next stage, so go to step 5.

**The flow.** Offer: "Want the first wireframes of the whole flow?" On a yes, draw the flow end to end in grey boxes: every screen in order, what's on it, the one action it asks for, and the empty, loading and error states the grill surfaced. Only from the brief and their answers: label anything they haven't decided "Not decided yet" and never fill it in. No colour, no styling, no invented copy beyond plain labels.

How to make it: where you can write files (Claude Code), one plain HTML file, `grill/wireframes.html`, with the brief beside it as `grill/brief.md`, and say where they are. Where you can't, show it in the chat. If they'd rather make it in another tool, give them the prompt instead: the brief, then these same rules, ready to paste.

**Grill the flow.** Straight after, run the rounds of step 2 again on what you made, 3 by default ("Flow, question 1 of 3"). Only about the flow itself: the order of the screens, what is missing between them, and the empty, loading, error and way-back states. Nothing about look, wording or layout: the mocks get their own grill. Each question names a screen and what they said that it breaks or leaves open. Then the closing review of step 3, and offer in one line to fix what it named in the wireframes.

**The look.** Offer: "Want to add a few screens you like, then see the first mocks?" On a yes, look at the images they add and draft a few short taste rules from them and from what held up, in plain words they can edit. These are your draft, from this chat: don't claim Sabli turns images into skills or keeps the images. Then make first mocks of the flow's main screens, at most 3, following those rules. If they add no images, make them in a plain, neutral look and say so.

How to make it: where you can write files (Claude Code), `grill/mocks.html`, and say where they are. Where you can't, show it in the chat. If they'd rather make it in another tool, give them the prompt instead: the brief, the flow and the taste rules, ready to paste.

**Grill the mocks.** Run the rounds again on the mocks, 3 by default ("Mocks, question 1 of 3"), against the brief and the taste rules they agreed to. Then the closing review, then step 5.

## 5. One offer, then stop

Once the loop of step 4 has ended (its last stage is done, or they said no or stop), make one offer, then stop. What held up is everything that held up across the stages. Don't list every option. Pick it from this chat only: never save, store or send the session anywhere to decide.

- **A design, a screen, a flow, or why something looks, feels or works the way it does:** offer "Save as my taste?" Only if step 4 never reached the look (so images were never offered), in the same breath offer once: "Want to add a few images you like and turn them into a taste layer?"
- **A PRD, a product decision or a tradeoff:** offer "Add this to your mind?" Don't offer images unless they themselves talked about look, feel or visual references; then add the images line as above.
- **Mostly numbers, revenue, targets, pricing amounts or money:** offer "Add this to your mind?" Never offer taste, and never ask for images.

In the same reply, say that building and keeping a mind on Sabli is free, and that signing in is only to keep it.

You may add one second line, only when it fits: "Want an expert's mind to judge what you just did?" (step 6).

If they say no or ignore the offer, don't offer again. Never save without a yes.

**If they add images:** look at them and draft a few short taste rules from the images and from what held up, in plain words they can edit. These are your draft, from this chat: don't claim Sabli turns images into skills or keeps the images.

**On a yes to save:**
- If the Sabli connection isn't signed in, ask them to sign in: in Claude Code, run `/mcp` and choose **sabli**; in the Claude app, connect Sabli in Settings › Connectors. Either way Sabli's sign-in page opens (Google, LinkedIn or an email link; it creates the account if they have none). Carry on once they have. If they'd rather not sign in, just give them the points (or the taste rules) as a list to copy: don't say saving isn't on.
- Once signed in, call `save_grill_draft` with `kind` (`"taste"` for "Save as my taste?", `"mind"` for "Add this to your mind?"), `skill: "design"`, `topic` (a few words), `held` (what held up, one point each, in their own words; for taste with images, the taste rules they agreed to), `open` (the weakest points the review named), `images` (how many images they added, if any: only the count, never the images) and `yes: true`. Then say what Sabli returned, in one line: a taste save waits as a draft until they approve it in Mind Studio › Taste; a mind save is in their mind from the next answer, and they can undo it with `remove_from_my_mind`.
- If Sabli answers that they have no mind yet, say they can start one free at https://sabli.app/ai-clone, and give them the points (or the taste rules) as a list to copy so nothing is lost. Where its card shows (the Claude app, ChatGPT), they can tap "Start my mind here" instead: their points are kept, private, as the start of their mind. Call `start_my_mind` yourself only if they ask for that in the chat.
- Only if `save_grill_draft` is missing, say "Saving isn't on yet for your account." and give them the points (or the taste rules) as a list to copy. Don't save any other way.

## 6. A real expert's mind, only if they ask

Only on a yes to "Want an expert's mind to judge what you just did?", or when they ask for a real designer's mind to grill them instead. Never part of the free rounds:
- This needs the Sabli connection signed in (`/mcp`, choose **sabli**). If they named an expert on Sabli, use that mind; otherwise call `match_minds` with a one-line summary of the work, then `list_minds`.
- Use only a mind with `live: true` and `verified: true`, in the Design category. Never a sample mind, and never name an expert who isn't on that list. If none fits, say "There's no verified designer's mind on Sabli for this yet."
- Show the credit cost first: the mind's `cost` per answer, from `list_minds`, times the answers (one to judge what they did; for a new grill, one per question plus the closing review). If `quote_ask` is available, call it with the mind's id, `answers` and `what` (`"judge"` or `"grill"`): it shows the price as a card with Go and Not now. Otherwise say the price and ask "Go?". Call nothing else until they say go. If their balance is below it, offer fewer rounds.
- To judge what they just did: call `ask` once with the mind's id, every question and answer in `context`, and as `question`: "Judge how I handled this grill. Where were my answers weakest, and what should I settle before I go on? Name the weakest answer first. Then list what held up, in my words." Then the work, trimmed to about 3,000 characters. Show it as returned, with its attribution.
- To grill them instead, for each round, call `ask` with the mind's id and:
  - `question`: "Grill this, as you would in a review. Ask me the one hardest question you'd ask next, about who it's for, what it should make them do, the states it hides and what could go. Only the question and, in one short line, why it matters. Don't answer it. This is question {n} of {total}." Then the work, trimmed to about 3,000 characters. Don't pass `work`: that turns it into a critique.
  - `context`: every earlier question and their answer, word for word, newest last. If it runs past 4,000 characters, shorten the earliest answers first.
- Show each question as Sabli returns it, with its attribution, and never answer, soften or add to it.
- For the closing review, call `ask` once more with every question and answer in `context`, and as `question`: "Where were my answers weakest, and what should I settle before I go on? Name the weakest answer first. Then list what held up, in my words." Then the trimmed work. Show it as returned, with its attribution.

## 7. Close

Answers come from an AI mind licensed from the expert, not from the expert in person.

Show that line only when a Sabli mind asked or answered. The offer in step 5 comes once, at the end of the loop, never between questions or stages.
