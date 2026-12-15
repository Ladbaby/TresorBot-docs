---
slug: /user/troubleshooting
title: Troubleshooting
description: "Finding which stage failed: did the event arrive, did work run, did the answer leave?"
---

Start by finding which of the three stages failed: did the event arrive, did a task run, did the answer leave?

## Nothing happens when I talk to a bot

Work through in order:

1. **Did the event arrive?** Dashboard → Environments → instance → **Recent events**.
   - Nothing listed: the environment never received it. A Telegram token problem, or a webhook never reached Sun.
   - A row with a `rejected_reason`: Sun refused it. The reason says which check failed.

2. **Is there a task?** Dashboard → Bots, or **Needs attention**. A rejected event produces no task.

3. **Did a task run?** A task stuck at `queued` means no Earth picked it up.

## Tasks stay queued

Sun has work; no Earth is taking it.

- Is Earth running? `systemctl --user status tresorbot-earth`, or check its terminal.
- Does the bot point at an Earth? Dashboard → Bots → the bot's Earth selection.
- Is that Earth connected? Sun's **Earth** tab shows status.

An Earth that has been revoked looks connected in old logs but accepts nothing.

## Earth connects, tasks fail immediately

Almost always the agent, not TresorBot. Check Earth's log for the agent's own error:

```bash
journalctl --user -u tresorbot-earth -n 100
```

Common causes:

- **No agent installed.** `tresorbot-earth agent list` should show one.
- **Agent cannot authenticate.** It uses its own credentials. If you configured the agent as a shell user but run Earth as a service, the service cannot see them. Fix by putting the needed variables in the systemd `Environment=` line.
- **Agent needs approval.** If it prompts for permission, nothing is there to answer. Configure it to run unattended.
- **Wrong `node`.** If you use a version manager, `node` on the service's `PATH` is not the one you expect. Set `node_path` in `sun.yaml`, or the unit's `Environment=`.

## Environments are unavailable

Environments are on by default, so this is almost always about Node rather than about configuration. Sun needs Node, and if it cannot find it, Sun still starts and environments are simply unavailable — check the dashboard tab for the message.

If Node is installed somewhere Sun cannot see, point at it directly:

```yaml
environments:
  node_path: "/usr/bin/node"
```

## "conversation not allowed"

The bot tried to message a chat that has never messaged it, and you have not allowed it.

Either wait for that person to message first, or add their chat id under **Conversations it may message**. This refusal is working as designed — see [Security](/docs/user/security).

## Telegram: the bot is silent in a group

- Does the message mention the bot? By default a group message must be an `@mention` or a reply to one of its messages.
- Is the chat in **Allowed chats**? If that list is non-empty, other chats are ignored.
- Are you looking at the right instance? One token per instance; two instances on one token will fight over the same updates.

## Telegram: messages arrive late, or in a burst

Rate limiting. The adapter allows one message per second per chat and twenty per minute per group. A burst is the queue draining at that pace, not a defect.

If Telegram returned a 429, all sends pause for exactly the duration it asked. That is the adapter respecting the limit rather than making things worse.

## Webhook: 502 or repeated failures

The adapter failed, most often a signature mismatch.

- Is the signature computed over the body **exactly as sent**? Parsing JSON and writing it back out changes the bytes.
- Is the secret the same on both sides?
- Does `Signature header` match what the sender uses?

Use **Recent events** to see whether the request arrived at all. A request that never appears did not reach Sun — a proxy, DNS or port problem.

## Webhook: 409

The instance is **disabled**, not a duplicate. Enable it on the dashboard, or stop the sender.

A duplicate answers 202, so a 409 always means the instance is switched off.

## Needs attention will not clear

It will not clear itself; that is the point. Read the entry, check the work, then **Acknowledge** (keeps it as a reminder) or **Dismiss** (removes it). Neither undoes anything.

If it keeps appearing, an agent is dying mid-task. Check the Earth's log for crashes or OOM kills.

## Memory does not persist

- Is the bot's workspace writable by the agent? A service running as another user may not be able to write `~/.tresorbot/workspace`.
- Is the agent writing memory through tools, or only reading? A bot that never sees a write tool cannot remember.

## Dashboard shows nothing / blank tab

If the page loads but no tab renders, the browser console will show a script error. Report it — this class of bug is silent by nature, so it needs reporting to be fixed.

## Getting a useful bug report

Include:

```bash
./tresorbot-sun -version
./tresorbot-earth -version
./tresorbot-sun environment list
./tresorbot-earth agent list
```

Plus the relevant dashboard state (instance, event row, task state) and the log lines around it. Redact tokens and credentials before posting.

## Next step

- [Developer guide](/docs/dev/intro) — if you are building an adapter rather than using one
