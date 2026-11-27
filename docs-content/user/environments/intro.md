---
slug: /user/environments/intro
title: Environments
description: "A place a bot can be reached from, and can act through."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

An environment is a place a bot can be reached from **and** act through. It works in both directions, which is why it is not simply called an "input".

- **Incoming** — it starts work. A message arrives, a pull request opens, a schedule fires. Each one becomes a task for one bot.
- **Outgoing** — it gives the bot tools. Send a reply, comment on a pull request, create a schedule.

An environment is a **kind**. An **instance** binds a kind to one bot with its own settings. Install Telegram once, then bind it to three bots with three different tokens.

## Available

| Environment | What starts work | Tools it gives the bot | Can create jobs |
| --- | --- | --- | --- |
| [Telegram](telegram) | messages | send, edit, react, typing, chat_info | — |
| [Cron](cron) | schedule fires | describe, next run, run now | yes |
| [Webhook](webhook) | HTTP POST | — | — |

Each page has its own settings reference.

## Installing

Installing an environment is **command line only**. The dashboard shows what is installed and lets you configure instances, but it cannot download one — that is a deliberate split, so a browser session can never fetch and execute code.

```bash
./tresorbot-sun environment install <bundle-url> --sha256 <digest>
./tresorbot-sun environment list
./tresorbot-sun environment remove telegram
```

`--sha256` is optional, and you should use it. Without it the download is not checked against anything: Sun reports the digest it computed and marks the environment unverified.

Bundles and digests are on the [TresorBot-environments releases page](https://github.com/Ladbaby/TresorBot-environments/releases).

## Enabling

Environments are off by default. This part is `sun.yaml`, not the dashboard, because it is runtime configuration rather than a per-instance setting.

```yaml
environments:
  enabled: true
  ingress_addr: "127.0.0.1:11522"
  max_pending_per_bot: 100
```

Sun needs Node for environments. If it is missing, Sun still starts and environments are simply unavailable — a missing optional feature should not stop the queue.

`ingress_addr` (where webhooks arrive) is a separate port from the dashboard on purpose: it lets you expose the webhook port without exposing your admin interface.

## Adding an instance

<Tabs>
  <TabItem value="dashboard" label="Web UI" default>

Open the **Environments** tab, press <kbd>Add an instance</kbd>, choose the environment, name the instance and pick the bot. Settings are rendered from the environment's own declarations, so you only see fields that environment actually has.

This is the only way to create an instance. Instances are stored in Sun's database with a per-instance revision, so two browser tabs cannot silently overwrite each other — a nested YAML map cannot express that.

  </TabItem>
  <TabItem value="yaml" label="config.yaml">

Not available. `sun.yaml` controls whether environments are switched on, where webhooks arrive, and how much may queue up — but never the instances themselves.

See [Configuration](#enabling) above for what the file does hold.

  </TabItem>
</Tabs>

A `sensitive` setting — a token, a signing secret — is entered as a reference:

```
env:TELEGRAM_BOT_TOKEN
```

Sun resolves it from its own environment at configure time and never stores the value. See [Security](/docs/user/security).

## What an environment cannot do

- It cannot choose which bot it feeds; each instance belongs to exactly one bot.
- It cannot reach another bot just by naming it. Sun requires a real **contacts** permission from the instance's own bot — the same rule that governs handing work to another bot.
- It cannot exceed `max_pending_per_bot`; beyond that, whatever is sending gets told to try again later.
- It cannot message anyone it likes — Sun decides who may be messaged, not the environment.

## Next step

- [Telegram](/docs/user/environments/telegram) — messages in, replies and tools out
- [Cron](/docs/user/environments/cron) — a schedule, and jobs a bot creates itself
- [Webhook](/docs/user/environments/webhook) — an HTTP POST becomes a task
