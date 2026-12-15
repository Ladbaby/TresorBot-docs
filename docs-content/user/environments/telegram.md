---
slug: /user/environments/telegram
title: Telegram
description: "A bot you can message in Telegram — messages in, answers and tools out."
---

Telegram is the fastest environment to try because it needs no public URL. Sun long-polls Telegram, so a machine behind NAT works.

## Before you start

- Sun running, with environments enabled — see [Environments](/docs/user/environments/intro).
- A bot token from [@BotFather](https://t.me/BotFather): send `/newbot` and follow the prompts.

## 1. Install it

In the **Environments** tab, find **Telegram** under *Available to install* and press **Install**. That is the whole step: Sun fetches the official bundle and checks it against the published fingerprint.

## 2. Create an instance

Still in the **Environments** tab, press <kbd>Add an instance</kbd>:

| Field | Value |
| --- | --- |
| Instance name | `chat` |
| Environment | `telegram` |
| Bot | the bot that should answer |
| Bot token | the token from @BotFather |
| Allowed chats | leave empty |
| Require an @mention in groups | on |
| Process messages that arrived while stopped | on |

Need a token? Open [@BotFather](https://t.me/BotFather) in Telegram, send `/newbot`, and follow the prompts. It replies with something like `123456789:AAH...`.

Paste that into **Bot token**. It is stored in Sun's database, and the field shows it afterwards as dots, so you can tell at a glance that it saved. If you would rather keep it out of the database entirely, see [Keeping the token out of the database](#keeping-the-token-out-of-the-database) at the end.

## 3. Talk to it

Open your bot in Telegram and send a message. A direct message is answered without an @mention; a group needs one.

The answer arrives in the same chat. There is no separate results page — the conversation is the interface.

If nothing happens, the instance card's **Recent events** shows whether the message arrived, or see [Troubleshooting](/docs/user/troubleshooting).

### Commands

Three commands are built in, and they work in any chat with the bot:

| Command | What it does |
| --- | --- |
| `/models` | Lists the bots this chat can talk to, as buttons. Tapping one switches the chat to that bot. |
| `/new` | Starts a fresh conversation. The earlier messages are kept in Sun, but the bot no longer sees them. |
| `/stop` | Stops the answer that is currently running, if there is one. |

`/models` shows the bot the instance is bound to plus any bot it has in its contacts, because those are the only bots it is allowed to reach. The choice is remembered per chat, so it survives a restart of Sun.

## You have a working chat bot

It answers in the same chat you wrote to, it remembers what you said earlier, and it can be told which bot should answer.

## Settings

| Setting | Type | Default | Notes |
| --- | --- | --- | --- |
| `bot_token` | string, **sensitive**, **required** | — | From @BotFather. Enter `env:NAME`. |
| `allowed_chats` | string list | empty | Chat ids that may talk to the bot. Empty accepts any chat that starts a conversation. |
| `require_mention` | bool | `true` | In a group, ignore messages that do not mention the bot. |
| `catch_up` | bool | `true` | Process messages that arrived while Sun was stopped. |
| `max_message_bytes` | int | `8192` | Longer incoming messages are cut off with a visible marker. |

Leaving `allowed_chats` empty looks permissive, but the two directions are checked separately. A stranger can message the bot and get an answer *in that conversation*; the bot still cannot start a conversation with anyone else.

## Who it may message

`send`, `edit` and `react` reach a person, so each one passes Sun's conversation allow-list before it is sent. `typing` and `chat_info` reveal nothing to a third party, so they are not checked.

A bot may only answer conversations that messaged it first, plus any you add under **Conversations it may message** on the instance card. That is what stops a bot tricked by something it read from messaging a stranger.

## Tools

| Tool | Use |
| --- | --- |
| `send` | Message a chat, optionally threading a reply. |
| `edit` | Replace a message it sent — good for progress updates. |
| `react` | Emoji reaction, cheaper than a reply. |
| `typing` | Typing indicator while it works. |
| `chat_info` | A chat's title, type and username. |

## Behaviour worth knowing

**Mention gating.** A group message must mention the bot, or be a reply to one of its messages. A reply counts as an implicit mention, which is how conversation works in a busy group.

**Long answers are split**, on paragraph boundaries, rather than truncated to Telegram's 4096-character limit.

**Rate limits are respected.** One message per second per chat, twenty per minute per group, and a 429 pauses *all* sends for exactly the duration Telegram asks — because a 429 penalises the whole bot token, not the one chat. A burst of replies arriving a second apart is the queue draining at that pace.

**Catch-up has a limit.** After a restart only what is still waiting is processed, newest first. A long outage does not replay a flood of old messages.

**Other bots are ignored**, including the bot itself.

## Multiple bots

Install once, then create one instance per bot, each with its own BotFather token. Never point two instances at the same token: they will compete for the same waiting updates and replies will arrive unpredictably.

## Keeping the token out of the database

A token pasted into the dashboard lives in Sun's database. If you would rather it did not, keep it in Sun's own environment and give the dashboard a reference instead.

Under systemd, add it to the unit:

```ini
Environment="TELEGRAM_BOT_TOKEN=123456789:AA...your-token"
```

Then reload and restart Sun. If you set the service up as a user unit, as the install guide does, keep `--user`:

```bash
systemctl --user daemon-reload
systemctl --user restart tresorbot-sun
```

If you installed it as a system unit, drop `--user` and use `sudo systemctl ...` instead.

Now put `env:TELEGRAM_BOT_TOKEN` in the **Bot token** field instead of the token itself. Sun resolves the reference when it configures the instance and never stores the value, so no backup, API response or log line contains it.

The trade is real in both directions: the database route is one step and survives a unit-file mistake; this route keeps the secret out of the database but needs a restart when the token changes.

## Next step

- [Cron](/docs/user/environments/cron) — a schedule, and jobs a bot creates for itself
- [Security](/docs/user/security) — what a bot reached this way can and cannot do
