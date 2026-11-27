---
slug: /user/agents/claude-code
title: Claude Code
description: "Runs Claude Code through its Agent SDK, using its own permission mode."
---

Runs Claude Code in the bot's workspace through the Claude Agent SDK, using the local Claude Code installation and its own settings, credentials and permission mode.

`capabilities: ["streaming", "thinking", "usage", "host_tools", "resume", "session_ref"]` · `requires: ["@anthropic-ai/claude-agent-sdk"]`

## Settings

| Setting | Notes |
| --- | --- |
| `cli_path` | Optional. The `claude` command or its package directory. Omit to discover it. |
| `model` | Omit to use Claude Code's own selection. |
| `thinking_level` | `off`, `low`, `medium`, `high`. |
| `permission_mode` | Claude Code's own permission mode. |
| `max_turns` | Caps how long one task may run. |

Stored in `~/.tresorbot/agents/claude-code/config.json`.

## Permission mode matters more here

Claude Code is strict about permissions by default, which is right for interactive use and wrong for a bot: a permission prompt inside a task has nobody to answer it.

Set `permission_mode` so the agent can finish work without anyone at the keyboard, and use `max_turns` to cap how far a single task can go. Together those two are what keeps this adapter in a safe range.

## Install

```bash
./tresorbot-earth agent install \
  https://github.com/Ladbaby/TresorBot-agents/releases/download/v1.0.0/claude-code-1.0.0.json \
  --sha256 <digest>
```

Requires `@anthropic-ai/claude-agent-sdk` and a working Claude Code login on the Earth machine.

## Next step

- [Codex](/docs/user/agents/codex) — the other SDK-based adapter
- [Agents overview](/docs/user/agents/intro) — which adapter needs what
