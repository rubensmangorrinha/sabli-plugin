---
name: grill-a-prd
description: Only when the person asks to grill, stress-test or poke holes in a PRD or a product decision. Claude asks the hard questions one at a time, free and without signing in, then says where the answers were weakest. A real product manager's mind on Sabli can grill them instead, for credits, only if they ask. Never start it on your own.
disable-model-invocation: true
---

# Grill a PRD

The grill is free. Claude asks the questions itself, one at a time, then gives a closing review. No sign-in to Sabli and no credits: during the free rounds, never call `ask`, `match_minds` or `list_minds`, and never stop because the person is signed out or out of credits.

## 1. Get the work

Ask for a PRD or a product decision, as text: pasted, a file they point to, or their description of it. Take out other people's names and personal details first.

## 2. The rounds (4 by default)

Ask one question per round, then wait for their answer. Each question is:
- the one hardest question a senior product manager would ask next in a review, about the problem, who asked for it, the number it moves, what it costs and what to cut;
- then, in one short line, why it matters.

Nothing else: no answer, no hints, no praise, no list of options. Each question builds on their earlier answers and goes after the weakest one. Number it ("Question 2 of 4"). Say once, with the first question, that they can say stop after any round. If they say stop, go to step 3 with the rounds so far, or end there if they'd rather not.

## 3. The closing review

Say where their answers were weakest and what to settle before they go on: name the weakest answer first, quoting it. Then list what held up, in their own words.

## 4. One save, only on a yes

After the closing review, and only then, offer once in one line:
- "Save as my taste?" if the session tested their taste (why it looks, feels or works the way it does).
- Otherwise "Add this to your mind?"

In the same line, say that building and keeping a mind on Sabli is free, and that signing in is only to keep it.

Never save unless they say yes. If they say no, don't offer again. On a yes:
- If the Sabli connection isn't signed in, ask them to run `/mcp`, choose **sabli** and sign in, then carry on once they have. If they'd rather not sign in, give them the points (what held up, what's open) as a list to copy.
- Once signed in, call `save_grill_draft` with `kind` (`"taste"` for "Save as my taste?", `"mind"` for "Add this to your mind?"), `skill: "prd"`, `topic` (a few words), `held` (what held up, one point each, in their own words), `open` (the weakest points the review named) and `yes: true`. Then say what Sabli returned, in one line: a taste save waits as a draft until they approve it in Mind Studio › Taste; a mind save is in their mind from the next answer, and they can undo it with `remove_from_my_mind`.
- If `save_grill_draft` isn't available, say "Saving isn't on yet for your account." and give them the points (what held up, what's open) as a list to copy. Don't save any other way.

## 5. A real expert's mind, only if they ask

If they want a real product manager's mind on Sabli to grill them instead, offer it as its own step, apart from the free rounds:
- This needs the Sabli connection signed in (`/mcp`, choose **sabli**). If they named an expert on Sabli, use that mind; otherwise call `match_minds` with a one-line summary of the work, then `list_minds`.
- Use only a mind with `live: true` and `verified: true`, in the Product category. Never a sample mind, and never name an expert who isn't on that list. If none fits, say "There's no verified product manager's mind on Sabli for this yet."
- Show the cost first: the mind's `cost` per answer, from `list_minds`, times the answers (one per question plus the closing review). Ask "Go?" and call nothing until they say yes. If their balance is below it, offer fewer rounds.
- Then, for each round, call `ask` with the mind's id and:
  - `question`: "Grill this, as you would in a review. Ask me the one hardest question you'd ask next, about the problem, who asked for it, the number it moves, what it costs and what to cut. Only the question and, in one short line, why it matters. Don't answer it. This is question {n} of {total}." Then the work, trimmed to about 3,000 characters. Don't pass `work`: that turns it into a critique.
  - `context`: every earlier question and their answer, word for word, newest last. If it runs past 4,000 characters, shorten the earliest answers first.
- Show each question as Sabli returns it, with its attribution, and never answer, soften or add to it.
- For the closing review, call `ask` once more with every question and answer in `context`, and as `question`: "Where were my answers weakest, and what should I settle before I go on? Name the weakest answer first. Then list what held up, in my words." Then the trimmed work. Show it as returned, with its attribution, then make the save offer in step 4.

## 6. Close

Answers come from an AI mind licensed from the expert, not from the expert in person.

Show that line only when a Sabli mind asked or answered. End your final reply with the save offer from step 4, never between questions.
