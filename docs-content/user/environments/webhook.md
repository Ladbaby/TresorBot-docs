---
slug: /user/environments/webhook
title: Webhook
description: "Turn an HTTP POST into a task, with Sun and the environment each checking one credential."
---

Lets another service start work: a pull request opens, a form is submitted, a monitoring check fails.

## 1. Install it

In the **Environments** tab, find **Webhook** under *Available to install* and press **Install**.

## 2. Make the receiver reachable

Give the webhook receiver its own port in `sun.yaml`:

```yaml
environments:
  enabled: true
  ingress_addr: "127.0.0.1:11522"
```

This is separate from the dashboard port **on purpose**. You will probably expose this port to the internet; you should not expose your owner dashboard with it.

Put it behind a reverse proxy with TLS, or tunnel it. Treat that URL like a password — anyone who can POST to it can start a task on your machine.

## 3. Create an instance

Dashboard → **Environments** → <kbd>Add an instance</kbd>, environment `webhook`:

| Setting | Value |
| --- | --- |
| Instance name | `github` |
| Bot | the bot that should handle it |
| Signing secret | a long random string you generate and give to the sender |
| Signature header | `X-Hub-Signature-256` |
| Prompt | `A pull request event arrived: {body}` |
| Accept these event kinds | leave empty, or `opened`, `synchronize` |

**Always set a signing secret.** Without one, anyone who finds the URL can make your bot run work, spend tokens, and write to its memory.

## 4. Get the URL and credential

On the instance card, press <kbd>Show webhook URL</kbd>. You get a URL like `https://your-host/ingress/github` and a credential to send as `Authorization: Bearer <value>`.

The credential is derived from Sun's `integration_token`, not stored, which is why it is shown on demand and cannot be recovered from the database.

## You have a webhook bot

A POST to that URL starts a task, and the bot's answer is delivered back through whichever other environment it has open.

## Settings

| Setting | Type | Default | Notes |
| --- | --- | --- | --- |
| `secret` | string, **sensitive** | — | Shared secret for the HMAC-SHA256 signature. Paste it, or enter `env:NAME` to read it from Sun's environment. |
| `signature_header` | string | `X-Hub-Signature-256` | Header carrying the signature; accepts a `sha256=` prefix. |
| `prompt` | string | `A webhook arrived:\n{body}` | Supports `{body}`, `{event}` and `{action}`. |
| `kinds` | string list | empty | Only pass on requests whose `action` or `event` is in this list. |

## The part everyone gets wrong: two passwords, two different jobs

| Header | Who checks it | What it proves |
| --- | --- | --- |
| `Authorization: Bearer` | **Sun** | This caller is allowed to use the webhook address |
| Signature header | **the environment** | This request really came from the sender |

You need both. Sun cannot check the sender's signature, because it does not know how that sender signs things. The environment cannot know which webhook addresses you opened up, because it never sees Sun's config.

Sun removes its own `Authorization` and `X-Api-Key` headers before passing the request on, so the sender's signature still matches what was originally sent.

## Signing the exact body you sent

The signature is computed over the body exactly as it was sent, byte for byte. Sun passes the body on base64-encoded so this stays possible: if anything parsed it into JSON and wrote it back out, the bytes would change and every signature would fail.

```bash
BODY='{"action":"opened","pull_request":{"title":"Add retries"}}'
SIG="sha256=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$SECRET" -r | cut -d' ' -f1)"
```

## Responses

| Status | Meaning |
| --- | --- |
| `202` | Accepted — including a repeat of something already received |
| `400` | Rejected: the body was malformed, or the signature check failed |
| `404` | No such instance |
| `409` | That instance is turned off |
| `502` | The environment could not be reached |

A repeat answers **202**, not an error. Sun recognises it by event id, so a webhook sent twice does not start two tasks — which also means a 202 does not prove a *new* task started. **Recent events** on the instance card is where you confirm that.

## When the bot is already backed up

If a bot already has `max_pending_per_bot` events waiting (100 by default), Sun answers with a failure the sender can retry, instead of accepting one more. An unlimited queue means one misbehaving sender can break that bot for everyone.

If you hit this, the bot is not keeping up. Either give it more capacity or send it less.

## Next step

- [Security](/docs/user/security) — what a webhook-triggered bot can reach
