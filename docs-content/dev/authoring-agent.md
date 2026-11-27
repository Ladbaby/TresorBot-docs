---
slug: /dev/authoring-agent
title: Authoring an agent
description: "An adapter is a manifest and an ES module, and the agent host already exists."
---

An agent adapter is `agent.json` plus an ES module. Earth installs only the adapters you choose, verified against a digest.

The agent host itself lives inside the TresorBot binary. You never clone a repo to run Earth.

## Shape

```
myagent/
  agent.json
  adapter.mjs
```

```json
{
  "name": "myagent",
  "version": "1.0.0",
  "display_name": "My Agent",
  "description": "Runs my agent in the bot's workspace.",
  "entry": "adapter.mjs",
  "protocol": 1,
  "capabilities": ["streaming", "usage", "host_tools", "resume"],
  "requires": ["@my/agent-sdk"],
  "limits": { "max_sessions": 24 },
  "settings": [
    { "key": "model", "type": "string", "description": "Model override." }
  ]
}
```

Capabilities are claims, not decoration — Earth and the dashboard use them to decide what to show and what to expect:

| Capability | Means |
| --- | --- |
| `streaming` | Reports partial output as it arrives |
| `thinking` | Exposes reasoning separately from the answer |
| `usage` | Reports token or cost usage |
| `host_tools` | Exposes tools the host provides (memory, delegation) |
| `resume` | Can continue a session across tasks |
| `session_ref` | Returns a stable session identifier |

## Two rules that matter

**Report usage honestly.** A bot that silently spends tokens with no accounting is one an operator cannot budget for.

**Do not invent settings you do not use.** Every declared setting appears on the dashboard, and one that changes nothing is a lie the operator has to discover by experiment.

## Testing

The agents repo has a conformance suite that exercises the protocol against the real host. `echo` there is the smallest useful adapter — start from it rather than from a blank file.

## Reference

- [TresorBot-agents](https://github.com/Ladbaby/TresorBot-agents)

## Next step

- [Install from source](/docs/dev/install-from-source) — build both binaries from a checkout
