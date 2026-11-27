---
slug: /user/agents/pi
title: pi
description: "The reference adapter \u2014 runs the local pi coding agent in the bot's workspace."
---

Runs the local pi coding agent in the bot's workspace, using its existing settings, model selection, credentials, extensions and skills.

`capabilities: ["streaming", "thinking", "usage", "host_tools", "resume", "session_ref"]` · `requires: ["@earendil-works/pi-coding-agent"]`

This is the reference implementation. If you are unsure which adapter to use, use this one.

## Settings

| Setting | Notes |
| --- | --- |
| `cli_path` | Optional. The `pi` command or its package directory. Omit to discover the installation. |
| `model` | Omit to use pi's own selection. |
| `thinking_level` | `off`, `low`, `medium`, `high`. |
| `tools` | Restrict which tools the agent may use. |

Stored in `~/.tresorbot/agents/pi/config.json`.

## Restricting tools

`tools` is the most effective single control you have. A bot that reads a hostile document can be talked into using whatever tools it holds; removing the ones it does not need is more reliable than instructing it not to use them.

Start narrow and widen only when a task actually needs more.

## Install

```bash
./tresorbot-earth agent install \
  https://github.com/Ladbaby/TresorBot-agents/releases/download/v1.0.0/pi-1.0.0.json \
  --sha256 <digest>
```

Requires `@earendil-works/pi-coding-agent` on the Earth machine.

## Next step

- [Claude Code](/docs/user/agents/claude-code) — if you already use it
- [Create a bot](/docs/user/getting-started) — step 5 binds an adapter to a bot
