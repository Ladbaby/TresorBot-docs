---
slug: /dev/authoring-environment
title: Authoring an environment
description: "The contract an environment implements, and the two rules that cause the most bugs."
---

An environment is `environment.json` plus an ES module. The [TresorBot-environments](https://github.com/Ladbaby/TresorBot-environments) repo has the contract in full, a conformance suite, and reference adapters.

This page covers what you need before you start.

## Shape

```
myenv/
  environment.json
  environment.mjs
```

```json
{
  "name": "myenv",
  "version": "1.0.0",
  "entry": "environment.mjs",
  "protocol": 1,
  "capabilities": ["deliver", "tools"],
  "settings": [
    { "key": "token", "type": "string", "sensitive": true, "required": true }
  ]
}
```

```js
export default function createInput({ mode } = {}) {
  return { createInstance };
}

function createInstance(ctx) {
  const { log, emit, cursor } = ctx;
  return {
    async start() {},
    async stop() {},
    async deliver({ deliveryKey, route, outcome }) {
      return { delivered: true };
    },
    async listTools() { return []; },
    async callTool({ name, arguments: args }) {},
  };
}
```

That is the reduced skeleton to copy. The annotated version, with what each method is for and when it is called, is in [Environment protocol](/docs/dev/environment-protocol#what-an-adapter-looks-like).

Capabilities: `deliver` (can send results back), `tools` (exposes tools), `manage` (Sun may provision instances of it), `webhook` (Sun forwards HTTP requests).

## Rule one: move the cursor only after Sun accepts the event

```
emit(event)
  ├─ accepted                  → advance cursor
  ├─ not accepted, retryable   → do NOT advance
  └─ not accepted, permanent   → advance, record the reason
```

A replay is cheap: Sun deduplicates by event id. A lost message is not. If you advance first, a crash between the two loses the event silently.

Get this wrong and the symptom is subtle — messages that vanish only under load or restart.

## Rule two: do not wait for the agent to finish

A task can take minutes. `emit()` returns once Sun has accepted the event, not once the work is done.

If your poll loop waits for anything after `emit`, intake stalls behind the slowest turn, and Telegram (or any sender with a limited queue) starts backing up. Hand the event over, then move on.

## Say what your tools can change

```js
{
  name: "send",
  description: "Send a message to a chat.",
  side_effect: "message",   // only for tools that reach a person
  parameters: { /* ... */ }
}
```

`side_effect: "message"` tells Sun this tool speaks to a human, so the conversation allow-list is checked before the call is forwarded. An unrecognised label **fails discovery** rather than being ignored — a misspelling must not publish an ungated send.

## The schema features Sun accepts

Sun validates tool schemas at discovery and rejects anything outside a strict subset, because a schema it cannot model would break the whole turn rather than one call.

| Allowed | Rejected |
| --- | --- |
| `type`, `properties`, `required` | `allOf`, `anyOf`, `oneOf`, `not` |
| `string` with `maxLength` | `$ref`, `$defs`, `definitions` |
| `integer`, `number`, `boolean` | `patternProperties`, `dependentSchemas` |
| flat arrays, enums | `if`/`then`/`else`, nested objects |

A bad schema marks the instance unhealthy rather than silently publishing part of its tool set.

## Testing

The conformance suite in the environments repo exercises the protocol against the real host:

```bash
node test/conformance.mjs
```

It catches the two failure modes worth catching: an adapter that answers the wrong method name, and one that emits events Sun refuses.

## Next

- [Environment reference](https://github.com/Ladbaby/TresorBot-environments)
- [Security](/docs/user/security) — what a gate stops, and what it does not
