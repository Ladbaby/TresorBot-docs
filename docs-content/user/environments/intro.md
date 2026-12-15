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

Open the **Environments** tab. The top of the page lists the official environments and their versions, each with an **Install** button.

Pick one and press **Install**. Sun downloads the bundle, checks it against the fingerprint published with the release, and makes it available — no restart, no URL to paste, no 64-character string to copy. Within a few seconds the entry reads **installed** and you can create an instance of it.

You cannot type a URL into that button. Sun reads the list of official environments from the TresorBot-environments release itself and installs only what that list names, so a browser session can never make your machine run code that the release does not contain.

If the list cannot be read, the tab says so and offers **Try again**; an empty list and an unreachable GitHub need different fixes.

### Installing without the dashboard

The command line does the same job, and is the route for a custom environment or a machine with no browser access:

```bash
./tresorbot-sun environment install <bundle-url> --sha256 <digest>
./tresorbot-sun environment list
./tresorbot-sun environment remove telegram
```

Here `--sha256` is optional: leave it off and the download is not checked against anything, and Sun reports the digest it computed and marks the environment unverified. For an adapter you did not write, always pass it.

## Settings

Environments are on already. You do not have to edit a config file to get them, and on a fresh install they appear in the dashboard as soon as Sun is running.

A few things are worth changing, though. This part is `sun.yaml`, not the dashboard, because it is runtime configuration rather than a per-instance setting.

```yaml
environments:
  ingress_addr: "127.0.0.1:11522"
  max_pending_per_bot: 100
```

Every field is optional, and the defaults are what most people want. To turn environments off completely, set `enabled: false`; that stops the background process and the webhook listener, and hides the tab.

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

See [Settings](#settings) above for what the file does hold.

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
