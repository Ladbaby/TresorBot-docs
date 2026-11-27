---
slug: /user/reach-it/telegram
title: Telegram
description: "A bot you can message in Telegram, end to end, in about ten minutes."
---

A bot you can message in Telegram, whose answers come back in the same chat.

Telegram is the fastest environment to try because it needs no public URL: Sun long-polls Telegram, so a machine behind NAT works.

## Before you start

- Sun running, with environments enabled — see [Environments](/docs/user/environments/intro).
- A bot token from [@BotFather](https://t.me/BotFather): `/newbot`, follow prompts.

## 1. Put the token where Sun can read it

**Do not paste the token into the dashboard.** Put it in Sun's environment and reference it.

If Sun runs under systemd, edit the unit:

```ini
Environment="TELEGRAM_BOT_TOKEN=123456789:AA...your-token"
```

Then `systemctl --user daemon-reload && systemctl --user restart tresorbot-sun`.

If you run Sun in a shell, `export TELEGRAM_BOT_TOKEN=...` before starting it.

Why: a token stored in the database is a token that appears in a backup, a dashboard response, or a log line. Sun resolves `env:NAME` at configure time and never stores the value.

## 2. Install the environment

```bash
./tresorbot-sun environment install \
  https://github.com/Ladbaby/TresorBot-environments/releases/download/v1.0.0/telegram-1.0.0.json \
  --sha256 <digest-from-digests.txt>

./tresorbot-sun environment list
```

## 3. Create an instance

Dashboard → **Environments** → <kbd>Add an instance</kbd>:

| Field | Value |
| --- | --- |
| Instance name | `chat` |
| Environment | `telegram` |
| Bot | the bot that should answer |

Settings:

| Setting | Value |
| --- | --- |
| Bot token | `env:TELEGRAM_BOT_TOKEN` |
| Allowed chats | leave empty |
| Require an @mention in groups | on |
| Process messages that arrived while stopped | on |

Leaving **Allowed chats** empty means "accept any chat that starts a conversation". That sounds loose, but the two directions are checked separately: a stranger can message the bot, and the bot can answer *that conversation* — nothing else. Fill it in if you also want to limit who may message it.

## 4. Talk to it

Open your bot in Telegram and send a message. A DM is answered without an @mention; a group needs one.

The answer arrives in the same chat. There is no separate "result" page — the conversation is the interface.

If nothing happens, the instance card's **Recent events** shows whether the message arrived. See [Troubleshooting](/docs/user/troubleshooting).

## You have a working chat bot

It answers in the same chat you wrote to, and it remembers.

Where the detail lives, so this page stays a walkthrough:

| Question | Page |
| --- | --- |
| Every setting, and what it defaults to | [Telegram reference](/docs/user/environments/telegram) |
| Why it may only message some chats | [Security](/docs/user/security) |
| Group behaviour, rate limits, splitting | [Telegram reference](/docs/user/environments/telegram) |
| It is not answering | [Troubleshooting](/docs/user/troubleshooting) |

## Two things worth doing now

**Restrict who can reach it.** By default any chat that messages the bot gets an answer. In the instance settings, fill in **Allowed chats** to limit that to specific chats.

**Know who it can message.** It may only answer conversations that messaged it first, plus any you add under **Conversations it may message** on the instance card. That is what stops a bot tricked by something it read from messaging a stranger.

## Next

- [Schedules](/docs/user/reach-it/schedules) — have it start work on its own
- [Telegram reference](/docs/user/environments/telegram) — the full settings table
