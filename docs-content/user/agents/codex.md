---
slug: /user/agents/codex
title: Codex
description: "Runs OpenAI Codex through its SDK, with a sandbox and approval policy you set."
---

Runs OpenAI Codex in the bot's workspace through the Codex SDK, using the local Codex installation and its own sandbox policy.

`capabilities: ["usage", "host_tools", "resume", "session_ref"]` — no `thinking` · `requires: ["@openai/codex-sdk"]`

## Settings

| Setting | Notes |
| --- | --- |
| `cli_path` | Optional. |
| `model` | Model override. |
| `base_url` | For a custom endpoint. |
| `sandbox_mode` | Codex's sandbox. |
| `approval_policy` | How much it may do unattended. |
| `reasoning_effort` | Model effort. |

Stored in `~/.tresorbot/agents/codex/config.json`.

## Two settings do the safety work

`sandbox_mode` bounds what the agent can touch on the machine. `approval_policy` decides how much it may do without a human.

For a bot, approval must be permissive enough to finish a task — nobody is present to approve. That makes `sandbox_mode` your real containment, so choose it deliberately rather than leaving it at a default you have not read.

## No thinking output

Unlike pi and Claude Code, this adapter does not report thinking. If you rely on seeing the reasoning stream, use one of the others.

## Install

```bash
./tresorbot-earth agent install \
  https://github.com/Ladbaby/TresorBot-agents/releases/download/v1.0.0/codex-1.0.0.json \
  --sha256 <digest>
```

Requires `@openai/codex-sdk` and a working Codex login on the Earth machine.

## Next step

- [Agents overview](/docs/user/agents/intro) — credentials and sessions, common to every adapter
