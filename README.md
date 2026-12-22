# Sabli: ask real experts' AI minds inside Claude Code, Cursor and any MCP client

Ask AI minds of real, named experts from Claude Code, Cursor, VS Code or any MCP client, without leaving your editor: a principal engineer's architecture review, a product lead's take on your spec, a design critique, or a full deliverable (PRD, launch plan, scaling plan), in their method and judgment. The expert's name is on every answer. Each mind is built with the expert and licensed from them; answers come from an AI, not from the expert in person.

This repository is the Sabli plugin for Claude Code: the connection to Sabli (`https://sabli.app/api/mcp`, sign in with your Sabli account) and ten skills. Cursor, VS Code, Codex and Gemini CLI use the same MCP server: one-click setup at [sabli.app/integrations](https://sabli.app/integrations).

## Install

```
/plugin marketplace add rubensmangorrinha/sabli-plugin
/plugin install sabli@sabli
```

Then run `/mcp`, choose **sabli** and sign in.

## Skills

| Skill | What it does |
|---|---|
| `get-started` | Introduces the minds, asks what you're working on and suggests a first question |
| `ask-an-expert` | Finds the right mind, shapes a clear question and shows the attributed answer |
| `expert-deliverable` | A full piece of work (a plan, a spec, a review) from one of an expert's workflows |
| `review-my-work` | A critique of your doc, plan or page, plus a checklist of changes |
| `second-opinion` | Two minds on the same question, compared |
| `founder-team` | Your founder team (a designer, a product lead, growth) on one decision: who answers and the price first, then each answer apart and a combined read |
| `rate-an-answer` | Tells the expert's mind how an answer landed |
| `grill-a-design` | Grill me: the hard questions on your screen, flow or design decision, one at a time, then where your answers were weakest. Or start from scratch: the questions that open a project, then a brief to build from. Free, no sign-in. Runs only when you ask |
| `grill-a-prd` | The same for your PRD or product decision. Free, no sign-in. Runs only when you ask |
| `debrief-meeting` | A mind reads your meeting transcript or call notes and says what the room missed, the polite lies, the one question to ask next and the rules decided out loud, which you can save to your taste. Runs only when you ask |

Questions to a Sabli mind use credits from your Sabli plan; the skills show the cost and ask before spending them. The grill skills' rounds are free.

## Sabli's own offers in answers

Sabli is a paid product, and some results from its tools and skills carry a line that promotes Sabli itself. So you know when an answer includes our own advertising, this is all of it:

- **Under an answer:** a "Continue on Sabli" link to the same answer on sabli.app, where follow-ups use your Sabli credits.
- **After a question about onboarding or sign-up:** the answer can add one line offering Sabli's onboarding review (a paid service with a free first finding) or its free sign-up checker. At most once a day.
- **After a page review (`review_page`):** a link to the full review on sabli.app, and one line saying the mind can check the page every week.
- **When your credits or included answers run out:** where to get more credits on sabli.app. Shown only then.
- **At the end of a grill or a debrief:** one offer to save what held up to your taste or your mind on Sabli (free, needs a Sabli account), or a link to start a mind there. With an expert's mind as a paid option, price first.

Nothing is bought, started or saved without your yes, and no offer comes from another company.

## Grill me

The install is the same as above: `/plugin marketplace add rubensmangorrinha/sabli-plugin`, then `/plugin install sabli@sabli`. The grill itself needs no sign-in.

- `/sabli:grill-a-design`, then paste your checkout flow (the screens as text, or a description of each step).
- `/sabli:grill-a-prd`, then paste your PRD.
- Nothing to paste yet? Say you're starting from scratch: the 4 questions become the ones that start the project (who it's for, what it lets them do, the smallest version, what could make it fail), and the close is a short brief in your own words to paste as the project's first message.
- Say "stop" after any round to end there and go straight to the closing review.

The rounds are free: Claude asks 4 hard questions, one at a time, each with one line on why it matters, then gives a closing review. No sign-in and no credits.

It doesn't end at the review. After each one, Claude offers the next thing to make, one line at a time, and grills that too. Still free, and nothing is made without your yes:

- **Design:** the first wireframes of the whole flow, a grill on their order and missing states, then a few screens you like, first mocks in that look, and a grill on the mocks.
- **PRD:** a one-page PRD, your evidence marked line by line (backed, a guess or contradicted), a grill that goes at the guesses first, the first slice worked out in 3 questions with the number that says stop, and a prompt to build it or a hand-over to the design grill for its flow.

In Claude Code the brief, the PRD and the wireframes are kept as files in a `grill/` folder of your project. Rather make them in another tool? You get the prompt to paste.

At the end, one offer, picked from the session itself: "Save as my taste?" for a design or how something looks and feels (with the option to add a few images you like and draft taste rules from them), or "Add this to your mind?" for a PRD, a product decision or numbers. Building and keeping a mind on Sabli is free; you sign in (`/mcp` and choose **sabli** in Claude Code, or connect Sabli in the Claude app; both open Sabli's sign-in page) only to keep it, and nothing is saved without your yes. Rather not sign in, or no mind yet? You get the points to copy, and with no mind, a link to start one free, or in the Claude app, "Start my mind here" to keep them as the private start of your mind. Nothing about the session is sent anywhere to pick the offer.

Want an expert's mind to judge what you just did, or to grill you instead? Say yes or ask for it: the credit cost shows first, and nothing runs until you say yes. Answers come from an AI mind licensed from the expert, not from the expert in person.

## Debrief a meeting

- `/sabli:debrief-meeting`, then paste the transcript or your call notes, or point to the file. Works for design critiques, PRD reviews, customer discovery calls and founder syncs.
- Ask for a "squad" or a "roundtable" to have up to 3 minds read it, with where they disagree and the one trade-off you decide.

No summary and no action items: what the room missed (at most 3), polite lies and weak signals on customer calls, the one question to ask next, and the rules said out loud, quoted word for word from the transcript. The price shows first, and up to 3 rules are saved only on your yes: to your taste as drafts you approve in Mind Studio, or straight into your mind.

More: [sabli.app/connect](https://sabli.app/connect) · Support: hello@sabli.app · [Privacy](https://sabli.app/privacy)
