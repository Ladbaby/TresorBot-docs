---
slug: /user/environments/webhook
title: Webhook
description: "Turns an HTTP POST into an event, with Sun and the adapter each checking one credential."
---

Turns an HTTP POST into an event, so an external service can start work: a pull request opens, a form is submitted, a monitoring check fails.

`capabilities: ["webhook", "deliver"]`

## Settings

| Setting | Type | Default | Notes |
| --- | --- | --- | --- |
| `secret` | string, **sensitive** | — | Shared secret for the HMAC-SHA256 signature. Enter `env:NAME`. |
| `signature_header` | string | `X-Hub-Signature-256` | Header carrying the signature; accepts a `sha256=` prefix. |
| `prompt` | string | `A webhook arrived:\n{body}` | Supports `{body}`, `{event}` and `{action}`. |
| `kinds` | string list | empty | Only pass on requests whose `action` or `event` is in this list. |

**Always set `secret`.** Without it, anyone who finds the URL can make your bot run work, spend tokens, and write to its memory.

## Two passwords, two different jobs

This is the part people get stuck on:

| Header | Who checks it | What it proves |
| --- | --- | --- |
| `Authorization: Bearer` | **Sun** | This caller is allowed to use the webhook address |
| Signature header | **the environment** | This request really came from the sender |

You need both. Sun cannot check the sender's signature, because it does not know how that sender signs things. The environment cannot know which webhook addresses you opened up, because it never sees Sun's config.

Sun removes its own `Authorization` and `X-Api-Key` headers before passing the request on, so the sender's signature still matches what was originally sent.

## Responses

| Status | Meaning |
| --- | --- |
| `202` | Accepted — including a repeat of something already received |
| `400` | Rejected: the body was malformed, or the signature check failed |
| `404` | No such instance |
| `409` | That instance is turned off |
| `502` | The environment could not be reached |

A repeat answers **202**, not an error. Sun recognises it by event id, so a webhook sent twice does not start two tasks — which also means a 202 does not prove a *new* task started. **Recent events** on the instance card is where you confirm that.

## Signing the exact body you sent

The signature is computed over the body exactly as it was sent, byte for byte. Sun passes the body on base64-encoded so this stays possible: if anything parsed it into JSON and wrote it back out, the bytes would change and every signature would fail.

```bash
BODY='{"action":"opened","pull_request":{"title":"Add retries"}}'
SIG="sha256=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$SECRET" -r | cut -d' ' -f1)"
```

## When the bot is already backed up

If a bot already has `max_pending_per_bot` events waiting (100 by default), Sun answers with a failure the sender can retry, instead of accepting one more. An unlimited queue means one misbehaving sender can break that bot for everyone.

If you hit this, the bot is not keeping up. Either give it more capacity or send it less.

## Walkthrough

See [Webhooks](/docs/user/reach-it/webhooks).

## Next step

- [Reach it: Webhooks](/docs/user/reach-it/webhooks) — wire a sender to this receiver
