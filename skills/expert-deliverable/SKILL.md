---
name: expert-deliverable
description: Use when the person wants a full piece of work written the way a named expert would do it, such as a plan, a spec or a review, through one of the expert's named workflows on Sabli.
---

# Get a deliverable from an expert's workflow

1. Find the mind (named by the person, or via `match_minds`), then call `about_mind` to see its formats and what each produces.
2. Show the formats that fit in one line each, with their price, and let the person pick one.
3. Collect what the workflow needs in one message: the goal, the audience, constraints, deadlines and any facts or numbers to use. Don't invent missing facts; ask for them or leave them out.
4. Call `ask` with the brief and the picked `format`.
5. Show the deliverable as returned, with its attribution block. Offer to adapt it to their format (a doc, a checklist, slides outline) without changing the expert's recommendations.
