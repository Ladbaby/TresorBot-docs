---
slug: /dev/intro
title: Development
pagination_next: null
description: "Building adapters, extending TresorBot, and working on it from source."
---

:::info You are past the user documentation

Everything here is for people **building** on TresorBot: writing an agent adapter, writing an environment, or working on TresorBot itself.

If you just want a bot that answers messages and runs on a schedule, you do not need any of this. Start at [Concepts](/docs/user/concepts), then [Install](/docs/user/getting-started).

:::

## Where things live

| Repository | Contains |
| --- | --- |
| [TresorBot](https://github.com/Ladbaby/TresorBot) | Sun, Earth and both hosts |
| [TresorBot-agents](https://github.com/Ladbaby/TresorBot-agents) | Agent adapters, conformance suite, `echo` reference |
| [TresorBot-environments](https://github.com/Ladbaby/TresorBot-environments) | Environment adapters, conformance suite, reference implementations |

## Two kinds of extension, and how they differ

They look similar — manifest plus an ES module, digest-pinned install, protocol over stdio — but they answer different questions:

| | Agent adapter | Environment |
| --- | --- | --- |
| Runs where | Earth | Sun |
| Question it answers | *How* is work done? | *Where* does work come from, and go back to? |
| Sees | One bot's turn, in its workspace | Many instances, one per bot |
| Trust | Runs the agent with its own permissions | Untrusted: Sun gates what it can reach |

The trust difference drives most of the design. An agent adapter is trusted with the machine. An environment is not trusted at all, which is why Sun — not the adapter — decides which bot an event belongs to and who the bot is allowed to message.

## Contents

- [Workflow](/docs/dev/workflow) — the edit, install, verify loop
- [Environment protocol](/docs/dev/environment-protocol) — wire methods and adapter lifecycle
- [Agent protocol](/docs/dev/agent-protocol) — the session model
- [Authoring an environment](/docs/dev/authoring-environment) — the rules that cause real bugs
- [Authoring an agent](/docs/dev/authoring-agent) — manifests and capability claims
- [Reference](/docs/dev/install-from-source) — building both binaries from source

## Next step

- [Workflow](/docs/dev/workflow) — the edit, install and verify loop
