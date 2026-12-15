---
slug: /user/security
title: Security
description: "What stops a bot doing something you did not intend, and what it does not protect you from."
---

A bot runs an agent that can edit files, run commands and call tools, triggered by events from outside. Worth knowing what stops it.

## Three checks before anything runs

Every request passes three checks, in this order:

```
1. Is this caller allowed in?        →  the webhook password
2. Which bot is this for?            →  the instance it was created for
3. What is this bot allowed to do?   →  its contacts, and who it may message
```

All three are Sun's checks, not the environment's. An environment is code someone else wrote, so it does not get to decide who can reach your bots.

## Targeting another bot

An event may *name* a target bot. That is a convenience so one environment can send work to different bots — it is not a permission.

Sun looks up that bot and then requires a real **contacts** entry from the instance's own bot to it — the same rule that governs delegation. Without that entry the event is rejected with `unauthorized_target`.

Why it matters: without this check, one installed environment could reach every bot in Sun just by guessing a name, including bots with more memory access or more dangerous permissions.

## Sending messages to people

This is the strictest check, because it reaches real people as you.

Every tool that can send something to a person is checked, and each tool has to declare that about itself when it is published — a tool cannot skip the check just because nobody remembered to add it to a list.

Before such a call goes out, Sun reads the conversation id **from the arguments the model actually produced** and requires that conversation to be allowed. It does not take the environment's word for it, because those arguments are the part an attacker can influence.

The mechanism, for anyone auditing it, is in [Authoring an environment](/docs/dev/authoring-environment).

A conversation counts as allowed if:

- the conversation messaged the bot before (learned), or
- you added it on the dashboard.

It must also not be blocked. A block stays in place even if that conversation keeps messaging the bot; otherwise the next message would quietly undo it.

Why this check lives in Sun rather than the environment: an agent can be talked into things by anything it reads. Without a check, a malicious document could make your bot message strangers from your own account.

**Answers are not blocked.** If a task was admitted, the answer is delivered. The work was already done because someone asked for it; swallowing the reply would leave a person waiting with no explanation.

## Secrets

Secret settings — bot tokens, signing secrets — can be pasted directly into the dashboard, or given as `env:VARIABLE_NAME` to read from Sun's own environment instead.

A pasted value is stored in Sun's database, and the dashboard shows it back as a masked field, so you can see that it saved. 
If you would rather the secret never sits in the database, use the `env:` form — Sun resolves that reference at configure time and stores only the name.
That is why a secret supplied by `env:` needs a Sun restart to change, while a pasted one can be edited in the dashboard.

## Where a bot can write

An agent works inside its Earth's workspace. Two constraints:

- The workspace is per Earth (`~/.tresorbot/workspace` by default). Two bots on one Earth share it unless you set a different `default_workspace`.
- The agent's own sandbox and permission settings still apply. TresorBot does not weaken them; it also does not strengthen them.

If a bot must not touch certain paths, that belongs in the agent's configuration or in its instructions — not in TresorBot, which has no filesystem policy of its own.

## Exposing it to the internet

The dashboard and the webhook receiver listen on separate ports on purpose.

- `bind_addr` — your dashboard. Keep this on localhost, or behind your VPN.
- `ingress_addr` — where webhooks arrive. This one is safe to expose, if it has TLS and a password.

Do not put both on a public address. The dashboard is a full admin interface: anyone who reaches it can change everything.

## What is not defended

Being explicit, so you can decide:

- **Text that tricks the bot.** A bot reading a hostile document, issue or email can be talked into anything its tools allow. The checks above limit how much damage that can do; they do not prevent it. Give a bot only the environments it needs.
- **An agent that ignores its instructions.** Bots are not a sandbox for the agent.
- **Revoking does not prove anything stopped.** Revoking an Earth cuts off control. It does not prove that programs already running on that machine stopped.
- **Anything the machine can reach.** A bot with shell access can reach whatever that machine can reach.
- **Cost.** An agent run costs what your agent costs. Schedules and bot-created jobs are capped (8 per instance) for exactly this reason.

## A practical default

For a bot reachable from chat:

1. One environment, one bot, one token.
2. Group mention required on.
3. Leaving Allowed chats empty is fine — the list of who it may message is the real limit.
4. Install only the agent you use, and pass `--sha256`.
5. Bot instructions that say what it must not do, and the tools it does not need removed from the adapter's `tools` setting.

That is a bot that answers, remembers, and cannot reach anyone you did not introduce it to.

## Next step

- [Troubleshooting](/docs/user/troubleshooting) — organised by which step failed
