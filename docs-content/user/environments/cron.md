---
slug: /user/environments/cron
title: Cron
description: "Recurring work on a schedule, including jobs a bot creates for itself."
---

Emits an event on a schedule, so recurring work arrives the same way a message does. One instance is one schedule.

`capabilities: ["deliver", "tools", "manage"]` · `limits: { max_instances: 32 }`

## Settings

| Setting | Type | Default | Notes |
| --- | --- | --- | --- |
| `schedule` | string, **required** | — | Five cron fields: minute hour day-of-month month day-of-week. |
| `text` | string, **required** | — | The prompt sent each time the schedule runs. |
| `timezone` | string | Sun's local | IANA name, e.g. `Europe/Berlin`. |
| `catch_up` | bool | `true` | Fire once on start if a scheduled time was missed while stopped. |

| Expression | Meaning |
| --- | --- |
| `0 7 * * *` | 07:00 every day |
| `30 18 * * 5` | 18:30 on Fridays |
| `0 */6 * * *` | Every six hours |
| `0 9 1 * *` | 09:00 on the first of the month |

## Catch-up

When Sun starts, it looks back up to 36 hours for the most recent time it should have run, and runs **once**. A week-long outage produces one run, not seven.

Turn it off where a late run is worse than no run.

## Tools

| Tool | Use |
| --- | --- |
| `describe_schedule` | Expression, time zone, prompt, armed state, last fired. |
| `next_run` | The next one to five fire times, in UTC. |
| `run_now` | Trigger immediately, in addition to normal times. |

## Jobs a bot creates itself

Because `manage` is declared, Sun synthesises three tools for every cron instance:

| Tool | Effect |
| --- | --- |
| `job_create` | A new schedule for the same bot, visible on the dashboard |
| `job_list` | The jobs this bot created from this instance |
| `job_delete` | Stops one immediately |

That is how "remind me every weekday at nine" becomes a schedule without the operator touching the dashboard.

The storage belongs to Sun, not the environment — a job **is** an ordinary Sun instance. So it shows up on the dashboard, is checked the same way, and needs no extra code from the environment.

The limits, all enforced by Sun:

- A bot may only create jobs from an instance that belongs to it, and the new job belongs to that same bot.
- Settings are validated exactly as the dashboard validates them.
- **At most 8 jobs per instance per bot.** Every run spends a model turn, so this caps the ongoing cost, not the storage.
- A bot may delete only what it created — never your own instances.
- Created instances carry `created_by_bot`, so you can see what it invented.

## Why it never runs twice

On each new minute Sun checks whether that minute matches the schedule. It remembers the last minute it ran, so a slow check or a restart cannot run the same minute twice. Nothing is checked every second — the smallest unit is one minute.

## Multiple schedules

One instance per schedule. For different times create `morning`, `midday`, `evening` — each with its own prompt and time zone. Or let the bot call `job_create`; the result is the same, only the author differs.

## Walkthrough

See [Schedules](/docs/user/reach-it/schedules).

## Next step

- [Reach it: Schedules](/docs/user/reach-it/schedules) — set up your first recurring job
