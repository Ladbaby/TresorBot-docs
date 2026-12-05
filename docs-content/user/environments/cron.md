---
slug: /user/environments/cron
title: Cron
description: "Recurring work on a schedule, including jobs a bot creates for itself."
---

Recurring work — a morning brief, a weekly review — that arrives the same way a message does. One instance is one schedule.

## 1. Install it

In the **Environments** tab, find **Cron** under *Available to install* and press **Install**.

## 2. Create an instance

Dashboard → **Environments** → <kbd>Add an instance</kbd>, environment `cron`:

| Setting | Value |
| --- | --- |
| Instance name | `morning` |
| Bot | the bot that should do the work |
| Schedule | `0 7 * * *` |
| Prompt | `Give me a brief: what changed since yesterday, and what needs me today.` |
| Time zone | `Europe/Berlin` (omit for Sun's local time) |

The schedule is five fields — minute, hour, day of month, month, day of week:

| Expression | Meaning |
| --- | --- |
| `0 7 * * *` | 07:00 every day |
| `30 18 * * 5` | 18:30 on Fridays |
| `0 */6 * * *` | Every six hours |
| `0 9 1 * *` | 09:00 on the first of the month |

## You have a schedule

It fires on time, and catches up after downtime on its own.

The result arrives through whatever other environments that bot has open — a Telegram message, for instance — because a schedule is where the work starts, not where it is reported.

## Settings

| Setting | Type | Default | Notes |
| --- | --- | --- | --- |
| `schedule` | string, **required** | — | Five cron fields: minute hour day-of-month month day-of-week. |
| `text` | string, **required** | — | The prompt sent each time the schedule runs. |
| `timezone` | string | Sun's local | IANA name, e.g. `Europe/Berlin`. |
| `catch_up` | bool | `true` | Fire once on start if a scheduled time was missed while stopped. |

## Catch-up after downtime

When Sun starts, it looks back up to 36 hours for the most recent time it should have run, and runs **once**. A week-long outage produces one run, not seven.

Turn `catch_up` off where a late run is worse than no run.

## Tools

| Tool | Use |
| --- | --- |
| `describe_schedule` | Expression, time zone, prompt, armed state, last fired. |
| `next_run` | The next one to five fire times, in UTC. |
| `run_now` | Trigger immediately, in addition to normal times. |

## Jobs a bot creates itself

A bot can create its own schedules. Say "remind me every weekday at nine" and it will, without you touching the dashboard.

Sun gives it three tools automatically, with no setup:

| Tool | Effect |
| --- | --- |
| `job_create` | A new schedule for the same bot, visible on the dashboard |
| `job_list` | The jobs this bot created from this instance |
| `job_delete` | Stops one immediately |

A job *is* an ordinary instance, so it shows up on the dashboard, is checked the same way, and needs no extra code from the environment.

The limits matter more than the mechanics:

- A bot may only create jobs from an instance that belongs to it, and the new job belongs to that same bot.
- Settings are validated exactly as the dashboard validates them.
- **At most 8 jobs per instance per bot.** Every run spends a model turn, so this caps the ongoing cost, not the storage.
- A bot may delete only what it created — never your own instances.
- Created instances carry `created_by_bot`, so you can see what it invented.

The 8-job limit is the number to watch. A bot that keeps creating schedules has misunderstood the request; delete the extras and say what you meant.

## Why it never runs twice

On each new minute Sun checks whether that minute matches the schedule. It remembers the last minute it ran, so a slow check or a restart cannot run the same minute twice. Nothing is checked every second — the smallest unit is one minute.

## Multiple schedules

One instance per schedule. For different times create `morning`, `midday`, `evening` — each with its own prompt and time zone. Or let the bot call `job_create`; the result is the same, only the author differs.

## Next step

- [Webhook](/docs/user/environments/webhook) — let another service start the work
