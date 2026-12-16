# Grill me (draft, not published)

Two skills in the shape of [mattpocock/skills](https://github.com/mattpocock/skills): one folder each, run in Claude only when you ask.

| Skill | What it does |
|---|---|
| `grill-a-design` | You bring a screen, a flow or a design decision. A live, verified designer's mind on Sabli asks the hard questions one at a time, then says where your answers were weakest. |
| `grill-a-prd` | You bring a PRD or a product decision. A live, verified product mind on Sabli does the same. |

Every question comes from the mind through Sabli's `ask` tool, never from Claude. The price shows before the first question, and every answer carries Sabli's attribution. You can stop at any round.

At the end, after the closing review, it offers one save: "Save in your mind", or "Save as my taste" when the session tested your taste. It saves only on a yes, as a draft that nothing uses until you approve it in Mind Studio. Saving is off for now: the save tool isn't on Sabli, so the skills say so and save nothing.

These skills are a draft: they're in a separate plugin that no marketplace lists, so installing `sabli@sabli` doesn't add them. To try them in one session, with the `sabli` plugin installed and signed in:

```
git clone -b claude/peaceful-keller-hjwwqz https://github.com/rubensmangorrinha/sabli-plugin
claude --plugin-dir sabli-plugin/drafts/grill-me
```

The questions come from a real expert's mind on Sabli, not from Claude. Want a mind to review your site too? https://sabli.app/website-review?ref=grill-me
