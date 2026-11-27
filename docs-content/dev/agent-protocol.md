---
slug: /dev/agent-protocol
title: Agent protocol
description: "How Earth drives an agent adapter: one session per task, events, and a single settled notification."
---

Earth runs one Node host for all agent adapters, the same pattern Sun uses for environments. Newline-delimited JSON over stdio, `protocol: 1`.

This is the **trusted** side of the two extension kinds: an adapter here runs the agent with the machine's own credentials and permissions.

## Methods

| Method | Purpose |
| --- | --- |
| `host/hello` | Handshake: protocol version, adapter catalogue |
| `host/reload` | Re-read the installed adapters |
| `session/open` | Open a session for one task, with everything resolved |
| `session/prompt` | Send the turn |
| `session/cancel` | Ask for a stop |
| `session/close` | Release the session |
| `host/shutdown` | Stop the host |

The host notifies Earth with `session/event` (streaming), `session/settled` (the turn is over), `session/log`, and `host/adapters_changed`.

## All settings are resolved before the call

`session/open` carries `workspace`, `state_dir`, `settings`, `instructions`, `history`, and the tool proxy address. **The adapter never reads environment variables or config files to decide what to do.** Earth resolved all of it.

That constraint is what makes an adapter portable and testable: given the same params, it behaves the same.

```ts
type OpenParams = {
  session_id: string;
  adapter: string;
  assignment_id: string;
  epoch: number;
  task_id: string;
  workspace: string;
  state_dir: string;
  settings?: Record<string, unknown>;
  instructions?: string;
  history?: { role: string; content: string }[];
  model_hint?: string;
  tool_url?: string;   // Earth's loopback tool proxy for this assignment
  tool_token?: string;
};
```

`tool_url` and `tool_token` are how the agent reaches bot tools (memory, delegation, environments). The runner credential never appears here, so an adapter cannot leak it.

## Exactly one finished notification per turn

`session/prompt` returns only whether the agent **accepted** the turn. Acceptance is not completion.

Exactly one `session/settled` ends it, and that is what Earth records:

| Field | Meaning |
| --- | --- |
| `stop_reason` | Why it ended |
| `text` | The final answer, on success |
| `usage` | Tokens or cost |
| `model`, `provider` | What actually ran, which may differ from the hint |
| `session_ref` | A stable handle, when `session_ref` is claimed |
| `error` | Set instead of `text` on failure |

Send it once. A second settled notification for the same session is a protocol error, and a missing one leaves the task running until Earth's ceiling ends it.

## Streaming is optional

Claim `streaming` and emit `session/event` as output arrives; do not claim it and send everything in `settled`. Both are valid. The dashboard just shows less for a non-streaming adapter.

Whatever you emit before `settled` is discarded once it arrives — `settled.text` is authoritative.

## Error codes that change what Earth does

| Reason | Earth's behaviour |
| --- | --- |
| `overloaded` | Backs off; the Earth is busy |
| `unknown_adapter` | Permanent; the adapter is not installed |
| `unknown_session` | Permanent; the session expired |
| `bad_request` | Permanent; the params were wrong |
| `protocol_mismatch` | Permanent; version skew |

Anything else is a plain failure. Use these rather than inventing a code Earth will treat as generic.

## Next step

- [Authoring an environment](/docs/dev/authoring-environment) — the rules that cause real bugs
