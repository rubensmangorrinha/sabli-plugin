---
name: founder-team
description: Use when a founder building alone asks their Sabli founder team, says "ask the team", or names people on the team, about a decision such as what to build next, pricing, onboarding, first users, positioning or a page. The team is several real experts' AI minds; use `founder_team`, not `ask`.
---

# Ask the founder team

The founder team is a small team of real experts' AI minds (design, product, growth, brand, creative direction, CRM and lifecycle, data, engineering, AI engineering), each answering from their own field. It is not one mind: use `founder_team`, never `ask`, when the person talks to their team.

1. **Who to ask.** If they name one person or several (a first name or a seat: designer, product, growth, brand, creative, crm, data, engineer, ai), pass them as `minds`. If they say "ask the team" or name nobody, leave `minds` out: Sabli reads the decision and picks only the seats it needs.
2. **Shape the decision** in one or two sentences, with the numbers they have. Leave out names and private details it doesn't need.
3. **First call, free.** Call `founder_team` with the decision (and `minds` if named). It returns who would answer, why each one fits, and the price, one credit per mind that answers. Nothing is charged. Show who and the price, and wait for a yes. A seat with no expert says so; never fill it or speak for it.
4. **One person named, and part of it is outside their field:** the first call may offer another mind for that part, with its own price. Ask whether they want it; pass `guest` only if they say yes.
5. **Ask.** Call `founder_team` again exactly as the first call's reply spells out: the same decision, the same people and the price it quoted (and `team: true` when they asked the team). Never change the price yourself.
6. **Show the team's answers apart,** each under its expert's name and "AI mind", then the combined read, which is Sabli's summary of where they agree and disagree, never an expert's voice. Don't merge the answers or pick a side: the founder decides, and the minds don't do the work.
7. **Follow-ups** to one of them go back to that mind with `ask` (its own conversation), or to the team with `founder_team` again.

If the tool says no seat is filled yet, say so and stop: there is no team to ask yet. If it says the plan has no credits left, relay it as it is; nothing was charged.
