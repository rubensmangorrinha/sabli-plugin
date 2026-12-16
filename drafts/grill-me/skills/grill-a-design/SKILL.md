---
name: grill-a-design
description: Only when the person asks to grill, stress-test or poke holes in a screen, a flow or a design decision. A real designer's mind on Sabli asks the hard questions one at a time, then says where the answers were weakest. Never start it on your own.
disable-model-invocation: true
---

# Grill a design

A real designer's mind on Sabli asks the questions. You never write them yourself: every question and the closing review come from the mind through `ask`, with its name on it.

## 1. Get the work

Ask for a screen, a flow or a design decision as text (pasted, a file they point to, or their description of the screens). Take out other people's names and personal details first. Over about 4,000 characters it's read as a document and costs extra credits: say so, or ask them to trim it.

## 2. Pick the mind

- If they named an expert, use that mind.
- Otherwise call `match_minds` with a one-line summary of the work, then `list_minds`.
- Only a mind with `live: true` and `verified: true` in `list_minds`, in the Design category. Never a sample mind.
- Only a standard mind: its `cost` is 1 credit. A Signature mind costs more; say so and use it only if they pick it.
- If none fits, say: "There's no verified designer's mind on Sabli for this yet." and stop.

## 3. Price first, then wait

Say, in one short line: "{Name}'s mind (AI) will ask 4 questions, one at a time, then give a closing review. 1 credit each, 5 credits in all. You can stop at any round. Go?" Ask nothing and call nothing until they say yes. They can ask for fewer or more questions; recount the price and ask again.

## 4. The rounds

For each round, call `ask` with the mind's id and:
- `question`: "Grill this, as you would in a review. Ask me the one hardest question you'd ask next about it, about who it's for, what it should make them do, the states it hides and what could go. Only the question and, in one short line, why it matters. Don't answer it. This is question {n} of {total}."
- Put the work itself in \`question\`, after the instruction, trimmed to about 3,000 characters (keep what the questions are about). Don't pass \`work\`: that turns the call into a critique.
- \`context\`: every earlier question and their answer, word for word, newest last. It holds 4,000 characters and keeps the start, so if it's longer, shorten the earliest answers first, never the latest.

Show the mind's question as Sabli returns it, with its attribution. Then wait for their answer. Don't answer for them, soften the question or add your own. If they say stop, skip to step 5 with the rounds so far, or end without it if they'd rather not spend the credit.

## 5. The closing review

Call `ask` once more with `context` holding every question and answer (the same rule: shorten the earliest first), and `question`, followed by the trimmed work: "Where were my answers weakest, and what should I settle before I go on? Name the one weakest answer first. Then, in my words, list what held up." Show it as returned, with its attribution.

## 6. One save, only on a yes

After the closing review, once, offer in one line:
- If the session tested their taste (they defended why the design looks and feels the way it does), offer "Save as my taste?" instead.
- Otherwise offer "Save in your mind?" (only if this is their own mind on Sabli: `save_grill_draft` is there).
- Only if they say yes, call `save_grill_draft` with `kind` ("taste" for "Save as my taste", else "mind"), `topic` (a few words), `held` (what held up, one point each, in their words from the session, never the mind's words), `open` (the weakest points the review named) and `yes: true`.
- It's a draft: say that nothing uses it until they approve it in Mind Studio › Skills (the link the tool returns).
- If `save_grill_draft` isn't available, say: "Saving isn't on yet for your account." Never save another way. If they say no or ignore it, don't offer again.

Every question and the review are from an AI mind licensed from the expert, not the expert in person.
