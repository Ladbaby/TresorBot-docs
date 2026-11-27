---
slug: /dev/environment-protocol
title: Environment protocol
description: "The wire between Sun and the environment host, and the lifecycle an adapter implements."
---

Sun runs one Node host process for all environment instances. Adapters are `import()`ed into it. Communication is newline-delimited JSON over stdio — JSON-RPC-shaped, with Sun using numeric ids and the host using `host:`-prefixed ones so the two never collide.

`protocol: 1`

## Methods

Sun calls these. Each has a compact and a verbose name; both are accepted.

| Method | Purpose |
| --- | --- |
| `environment/hello` | Handshake: protocol version, catalogue, `max_instances` |
| `environment/reload` | Re-read the installed catalogue after an install |
| `environment/config` | Configure one instance with its settings |
| `environment/start` | Begin polling / connecting |
| `environment/stop` | Stop, without unloading |
| `environment/webhook` | Forward an HTTP request (raw body, headers) |
| `environment/deliver` | Send one task result to its adapter |
| `environment/tools_list` | Publish the instance's tools |
| `environment/tools_call` | Run one tool |
| `environment/shutdown` | Stop the host |

The host notifies Sun with `environment/health`, `environment/log`, `environment/cursor_*` traffic, and `environment/environments_changed` after a reload.

## What an adapter looks like

```js
export default function createInput({ mode } = {}) {
  return { createInstance };
}

function createInstance(ctx) {
  const { log, emit, cursor, settings } = ctx;
  return {
    async start() {},       // begin reading your source
    async stop() {},        // stop; must be safe to call twice
    async deliver({ deliveryKey, route, outcome, attempt }) {},
    async listTools() { return []; },
    async callTool({ name, arguments: args, callId }) {},
    async handleWebhook({ method, path, headers, body }) {}, // webhook capability
  };
}
```

`start` returning normally is what marks the instance healthy. A throw marks it unhealthy without affecting siblings — one bad adapter does not take down the host.

## When Sun accepts an event

`emit()` returns an `Ack`:

| Field | Meaning |
| --- | --- |
| `accepted` | Sun took the event |
| `task_id` | The task it belongs to |
| `duplicate` | Sun already has this event; `accepted` is still true |
| `retryable` | "try again shortly" vs "never" |
| `reason` | A fixed code your code can check against |

The contract:

```
accepted                    → advance your cursor
accepted, duplicate         → advance (the work is already queued)
not accepted, retryable     → do NOT advance
not accepted, permanent     → advance and record why
```

Advancing on a duplicate is what makes resending safe: Sun recognises a repeat by event id, so sending the same event twice costs one lookup, while skipping an event loses it for good.

## Cursors

`cursor.get(key)` and `cursor.set(key, value)` save strings per instance, in Sun's database. They survive restarts and crashes, so they are where something that polls stores its position.

Values are capped at 64 KiB. Do not use them as storage — they hold a position, not data.

## Capabilities

| Capability | What Sun does with it |
| --- | --- |
| `tools` | Allows `tools_list` / `tools_call` for this instance |
| `webhook` | Sends incoming HTTP requests to this instance |
| `manage` | Synthesises `job_create` / `job_list` / `job_delete` |
| `deliver` | Informational: says the adapter intends to deliver results |

Only `tools`, `webhook` and `manage` change what Sun does. `deliver` is a statement of intent, not a switch: delivery is attempted whenever the adapter defines `deliver()`, and returns `no_deliver` if it does not.

## Settings

Declared in the manifest; Sun validates and renders them, and the adapter receives resolved values. A `sensitive` setting entered as `env:NAME` arrives already resolved — the adapter never sees the reference, and Sun never stores the value.

## How one adapter is kept apart from another

There is one host process, deliberately. Containment is:

- a per-adapter `try`/`catch` that marks one instance unhealthy,
- a supervisor that restarts the host with backoff after a crash,
- cursors persisted in Sun, so a restart resumes from its position.

A wedged adapter stops itself at the protocol's ceiling rather than being `SIGKILL`ed, which means siblings keep running. A process-per-instance model was considered and rejected for this build.

## Next step

- [Agent protocol](/docs/dev/agent-protocol) — the same shape, for the output side
