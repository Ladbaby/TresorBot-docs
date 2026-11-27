---
slug: /user/reach-it/schedules
title: Schedules
description: "Recurring work, catch-up after downtime, and jobs a bot creates itself."
---

Recurring work — a morning brief, a weekly review — that arrives the same way a message does.

Schedules use the `cron` environment.

## Install

```bash
./tresorbot-sun environment install \
  https://github.com/Ladbaby/TresorBot-environments/releases/download/v1.0.0/cron-1.0.0.json \
  --sha256 <digest>
```

## A fixed schedule

Dashboard → **Environments** → <kbd>Add an instance</kbd>, environment `cron`:

| Setting | Value |
| --- | --- |
| Instance name | `morning` |
| Bot | the bot that should do the work |
| Schedule | `0 7 * * *` |
| Prompt | `Give me a brief: what changed since yesterday, and what needs me today.` |
| Time zone | `Europe/Berlin` (omit for Sun's local time) |

The schedule is five fields — minute, hour, day of month, month, day of week — so `0 7 * * *` is 07:00 daily and `30 18 * * 5` is 18:30 on Fridays. More examples are in the [cron reference](/docs/user/environments/cron#settings).

The result arrives through whatever environments that bot has open — a Telegram message, a commentary — because a schedule is where the work starts, not where it is reported.

## Jobs a bot creates itself

A bot can create its own schedules. Say "remind me every weekday at nine" and it will, without you touching the dashboard.

Sun gives it three tools automatically — `job_create`, `job_list` and `job_delete` — and it uses them without any setup.

The limits matter more than the mechanics: **a bot can create at most 8 jobs per instance**, it can only delete jobs it created itself, and every job it makes appears on the dashboard marked `created_by_bot`. Settings are validated exactly as the dashboard validates them.

The 8-job limit is the number to watch. A bot that keeps creating schedules has misunderstood the request; delete the extras and say what you meant.

Full rules: [cron reference](/docs/user/environments/cron#jobs-a-bot-creates-itself).

## You have a schedule

It fires on time, and catches up after downtime on its own.

Where the detail lives:

| Question | Page |
| --- | --- |
| Every setting and default | [Cron reference](/docs/user/environments/cron) |
| Catch-up window, and turning it off | [Cron reference](/docs/user/environments/cron) |
| Multiple schedules | [Cron reference](/docs/user/environments/cron) |
| It did not fire | [Troubleshooting](/docs/user/troubleshooting) |

## Next

- [Webhooks](/docs/user/reach-it/webhooks) — let another service start the work
- [Cron reference](/docs/user/environments/cron) — the full settings table
