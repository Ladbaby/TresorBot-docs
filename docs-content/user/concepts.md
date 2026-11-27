---
slug: /user/concepts
title: Concepts
description: "The five words that carry the design: bots, Earth, tasks, environments, memory."
---

Five words carry the whole design. Everything else is detail.

## Bot

A bot is a named identity with its own memory. It has an alias (the name you address it by), a display name, instructions, and an **agent adapter** that decides what actually does the work. Two bots may share an Earth and use different agents.

A bot is not a model. It is the *persona plus its memory*. The model is the agent's business.

## Earth

A machine that runs bots. You register an Earth in Sun once, give it a token, and it dials out to Sun — so an Earth behind NAT works without any port forwarding.

One Earth runs many bots. If one machine is too small, add another; a bot runs on whichever Earth it is assigned to.

## Task

Every request becomes a task: a queue row with a state.

| State | Meaning |
| --- | --- |
| `queued` | Waiting for an Earth |
| `running` | An Earth is working on it |
| `completed` | Finished; the answer exists |
| `failed` | Stopped by an error |
| `needs_attention` | Stopped, and it may have already changed something |

`needs_attention` is its own state, not a kind of error. When work stops unexpectedly after it may already have changed something, TresorBot will not claim it failed — a person needs to look. See [Needs attention](#needs-attention).

## Environment

Anything that can reach a bot in **both directions**:

- **Incoming**: it starts work. A message arrives, a PR opens, a schedule fires — each becomes a task.
- **Outgoing**: it gives the bot tools to call. Send a reply, comment on a PR, create a schedule — or, uniquely, send a message as you.

An environment is a *kind* (Telegram, webhook, cron). An **instance** is one kind connected to one bot, with its own settings. Install Telegram once, then connect it to three bots with three different tokens.

[Environments](/docs/user/environments/intro) has the detail.

## Memory

Each bot keeps Markdown files in its workspace. The agent reads and writes them through tools, so memory survives across tasks and across agent restarts.

Bots can also be given **contacts** — other bots they are allowed to hand work to. That same permission is what lets an environment address a particular bot: see [Security](/docs/user/security).

## Needs attention

A task can stop in a way where nobody knows whether its side effects happened. The usual cause is an agent process that died mid-edit, or an Earth that went silent.

TresorBot does not guess. It marks the task `needs_attention`, tells whoever asked that the result is uncertain, and lists it on the dashboard until someone acknowledges or dismisses it. Acknowledging keeps it as a reminder; dismissing removes it from the list. Neither pretends to undo anything.

The dashboard's **Needs attention** tab is the only place this appears. If it is not empty, something needs a human.

## What Sun and Earth never do

Worth knowing, because it explains many design choices:

- **Sun never runs your agent.** It queues work and stores results.
- **Earth never decides which bot a message belongs to.** Sun does, and only where a real contact permission exists.
- **An environment never touches the database.** It reads its source and hands events to Sun, which decides what to do with them.
- **TresorBot does not create routes in Tresor.** You configure the alias in both, the same way.

## Next step

- [Getting started](/docs/user/getting-started) — the five steps, if you have not built one yet
- [Security](/docs/user/security) — what a bot can reach before you point it at real work
