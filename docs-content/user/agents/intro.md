---
slug: /user/agents/intro
title: Agent adapters
description: "Earth runs the agent you already have \u2014 TresorBot bundles no model."
---

An agent adapter connects Earth to an agent you already run. TresorBot does not bundle a model: it borrows yours, with its own credentials, settings and permissions.

That is the core idea. You already chose your agent and pay for it. TresorBot gives it memory, a queue, and surfaces to act on.

## Available

| Adapter | Runs | Needs |
| --- | --- | --- |
| [pi](pi) | The pi coding agent | `@earendil-works/pi-coding-agent` |
| [claude-code](claude-code) | Claude Code, via its Agent SDK | `@anthropic-ai/claude-agent-sdk` |
| [codex](codex) | OpenAI Codex, via its SDK | `@openai/codex-sdk` |

All three support streaming, usage reporting, resumable sessions and host tools. `codex` does not report thinking output.

**If unsure, pick pi.** It is the reference adapter the others are tested against.

## Install

```bash
./tresorbot-earth agent install <bundle-url> --sha256 <digest>
./tresorbot-earth agent list
./tresorbot-earth agent remove pi
```

Adapters land in `~/.tresorbot/agents/<name>/`.

`--sha256` is optional and you should use it. Without it, Earth reports the digest it computed and marks the adapter unverified — HTTPS alone does not tell you the bytes are the ones the author published.

## Sessions

An adapter that claims `resume` keeps a session across tasks, so the agent does not re-read the whole workspace every time.

That is usually what you want. It has one consequence worth knowing: if a bot starts behaving as if it remembers something you changed, clear the session rather than explaining the same thing twice.

## Credentials are the agent's own

Adapters use your existing Claude Code login, Codex configuration or pi settings. TresorBot does not ask for API keys and does not store them.

The consequence is worth stating plainly: **if your agent cannot run unattended, neither can your bot.** A tool that prompts for approval will hang or fail inside a task, because nobody is at the keyboard. Configure permission and approval settings so it can work without a human, and rely on environment limits and bot instructions to constrain what it does.

Under systemd, a service does not read your shell profile. Put an API key or a `node` path in the unit's `Environment=` line, or the agent starts and immediately fails.

## Next step

- [pi](/docs/user/agents/pi) — the reference adapter, and the one the others are tested against
