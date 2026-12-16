# Grill me (draft, off by default)

Two skills, `grill-a-design` and `grill-a-prd`, kept here as a separate plugin that no marketplace lists, so nobody gets them by installing `sabli@sabli`. That is the flag: off unless you load this folder yourself.

Turn it on for a session (with the `sabli` plugin installed and signed in, for the connection):

```
git clone -b claude/peaceful-keller-hjwwqz https://github.com/rubensmangorrinha/sabli-plugin
claude --plugin-dir sabli-plugin/drafts/grill-me
```

To ship it later: move the two folders into `skills/` (or list this plugin in `.claude-plugin/marketplace.json`).

The save at the end (`save_grill_draft`) is a Sabli MCP tool that is only registered when the server sets `GRILL_SAVE_ENABLED=1`; until then the skills say saving isn't on yet. More: https://sabli.app/services/grill-me?ref=grill-me
