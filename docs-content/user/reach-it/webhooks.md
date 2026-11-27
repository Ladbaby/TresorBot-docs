---
slug: /user/reach-it/webhooks
title: Webhooks
description: "Driving a bot from another service, with two credentials doing two jobs."
---

Lets another service start work: a pull request opens, a form is submitted, a monitoring check fails.

The `webhook` environment receives an HTTP POST and turns it into a task.

## Install

```bash
./tresorbot-sun environment install \
  https://github.com/Ladbaby/TresorBot-environments/releases/download/v1.0.0/webhook-1.0.0.json \
  --sha256 <digest>
```

## Make the receiver reachable

Give the webhook receiver its own port in `sun.yaml`:

```yaml
environments:
  enabled: true
  ingress_addr: "127.0.0.1:11522"
```

This is separate from the dashboard port **on purpose**. You will probably expose this port to the internet; you should not expose your owner dashboard with it.

Put it behind a reverse proxy with TLS, or tunnel it. Treat that URL like a password — anyone who can POST to it can start a task on your machine.

## Create an instance

Dashboard → **Environments** → <kbd>Add an instance</kbd>, environment `webhook`:

| Setting | Value |
| --- | --- |
| Instance name | `github` |
| Bot | the bot that should handle it |
| Signing secret | `env:GITHUB_WEBHOOK_SECRET` |
| Signature header | `X-Hub-Signature-256` |
| Prompt | `A pull request event arrived: {body}` |
| Accept these event kinds | leave empty, or `opened`, `synchronize` |

The prompt supports `{body}`, `{event}` and `{action}`.

**Always set a signing secret.** Without one, anyone who finds the URL can make your bot run work, spend tokens, and write to its memory.

## Get the URL and credential

On the instance card, **Show webhook URL**. You get:

- a URL like `https://your-host/ingress/github`
- a credential for `Authorization: Bearer <value>`

The credential is derived from Sun's `integration_token`, not stored, which is why it is shown on demand and cannot be recovered from the database.

## You have a webhook bot

A POST to that URL starts a task, and the bot's answer is delivered back through whichever environment it has open.

Where the detail lives:

| Question | Page |
| --- | --- |
| Every setting and default | [Webhook reference](/docs/user/environments/webhook) |
| What each status code means | [Webhook reference](/docs/user/environments/webhook) |
| Signing over raw bytes | [Webhook reference](/docs/user/environments/webhook) |
| A 502 or 409 | [Troubleshooting](/docs/user/troubleshooting) |

## The part everyone gets wrong

**Two passwords do two different jobs.** `Authorization: Bearer` proves the caller may use this webhook address, and Sun checks it. The signature header proves the request really came from the sender, and the environment checks it.

Send both, and compute the signature over the body **exactly as you send it** — not over a version you parsed and wrote back out.

Why it is split that way: [webhook reference](/docs/user/environments/webhook#two-passwords-two-different-jobs).

## Next

- [Webhook reference](/docs/user/environments/webhook) — settings and response codes
- [Security](/docs/user/security) — what a webhook-triggered bot can reach
