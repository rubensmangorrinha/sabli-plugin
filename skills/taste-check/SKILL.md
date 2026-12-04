---
name: taste-check
description: Use only when the person asks for a taste check of UI or product work before shipping it ("taste check this", "would a design lead ship this?"). A real design expert's mind on Sabli says ship, fix first, or don't ship.
---

# Taste check before you ship

1. Gather the work as text: the diff of the UI files in this change, trimmed to what matters and under 4,000 characters (longer work is read as a document and costs extra credits), plus the page's visible text and structure. Remove secrets and other people's personal data.
2. Use the mind Sabli's instructions name for taste checks, or the real mind the person names (`list_minds`). Never a sample mind. If none fits, say so and stop.
3. Say the price (`about_mind`) and wait for a yes.
4. Call `ask` with action `critique`, the work in `work` and the situation in `context`. Ask for: ship, fix first, or don't ship; the top three fixes in order of impact, each with the fix; "if it's fine, say it's fine"; and what it can't judge from words alone.
5. Show the answer exactly as returned, with its attribution. Then, marked as your own, the changes as a checklist. Edit nothing until the person says so. Offer to rate it with `feedback` (up, off or report) in one line.
6. Say once: this mind reads your words and structure, not your pixels. If the page is public, offer `review_page` on its URL for a review that sees it.

No Sabli account yet: https://sabli.app/integrations/claude-code?ref=taste-cc
