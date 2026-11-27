---
slug: /user/environments/telegram
title: Telegram
description: "Chat as an environment \u2014 messages in, answers and tools out, with flood control."
---

Talks to a bot's Telegram chats. Messages arrive as events; the answer goes back to the chat it came from. No public URL is needed: Sun long-polls Telegram, so a machine behind NAT works.

`capabilities: ["deliver", "tools"]`

## Settings

| Setting | Type | Default | Notes |
| --- | --- | --- | --- |
| `bot_token` | string, **sensitive**, **required** | — | From @BotFather. Enter `env:NAME`. |
| `allowed_chats` | string list | empty | Chat ids that may talk to the bot. Empty accepts any chat that starts a conversation. |
| `require_mention` | bool | `true` | In a group, ignore messages that do not mention the bot. |
| `catch_up` | bool | `true` | Process messages that arrived while Sun was stopped. |
| `max_message_bytes` | int | `8192` | Longer incoming messages are cut off with a visible marker. |

Leaving `allowed_chats` empty looks permissive, but the two directions are checked separately. A stranger can message the bot and get an answer *in that conversation*; the bot still cannot start a conversation with anyone else.

## Tools

| Tool | Use |
| --- | --- |
| `send` | Message a chat, optionally threading a reply. |
| `edit` | Replace a message it sent — good for progress updates. |
| `react` | Emoji reaction, cheaper than a reply. |
| `typing` | Typing indicator while it works. |
| `chat_info` | A chat's title, type and username. |

`send`, `edit` and `react` reach a person, so each one passes Sun's conversation allow-list before it is sent. `typing` and `chat_info` reveal nothing to a third party, so they are not checked.

## Behaviour worth knowing

**Mention gating.** A group message must mention the bot, or be a reply to one of its messages. A reply counts as an implicit mention, which is how conversation works in a busy group.

**Long answers are split**, on paragraph boundaries, rather than truncated to Telegram's 4096-character limit.

**Rate limits are respected.** One message per second per chat, twenty per minute per group, and a 429 pauses *all* sends for exactly the duration Telegram asks — because a 429 penalises the whole bot token, not the one chat. A burst of replies arriving a second apart is the queue draining at that pace.

**Catch-up has a limit.** After a restart only what is still waiting is processed, newest first. A long outage does not replay a flood of old messages.

**Other bots are ignored**, including the bot itself.

## Catching up after downtime

`catch_up` on means a message sent while Sun was off is still processed. Off means the backlog is skipped on start — useful when a late answer is worse than no answer.

## Multiple bots

Install once, then create one instance per bot, each with its own BotFather token. Never point two instances at the same token: they will compete for the same waiting updates and replies will arrive unpredictably.

## Walkthrough

An end-to-end setup, including where to put the token, is in [Telegram in 10 minutes](/docs/user/reach-it/telegram).

## Next step

- [Reach it: Telegram](/docs/user/reach-it/telegram) — the walkthrough, start to first message
