---
slug: /user/getting-started
title: Getting started
description: "One path from nothing to a bot that answers you. Five steps, each with a checkpoint."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

You need a running **Tresor** first. TresorBot routes bots through it; it does not replace it.

**Budget about 20 minutes.** Two machines are possible, but one is fine: Sun and Earth can share a machine.

## ✅ Prerequisites

- A running **Tresor** instance, and the URL it listens on.
- **Node.js 20+** on the machine that runs Earth. Earth runs the agent adapters, and they are Node programs.
- One agent you already use — pi, Claude Code, or Codex — with credentials that work without a human answering prompts.

```mermaid
flowchart LR
  A[1. Install] --> B[2. Sun]
  B --> C[3. Earth]
  C --> D[4. Agent]
  D --> E[5. Bot]
  E --> F[Talk to it]
```

---

## Step 1 — Install the binaries

<Tabs>
  <TabItem value="linux" label="Linux / macOS" default>

```bash
curl -fsSL https://raw.githubusercontent.com/Ladbaby/TresorBot/main/setup.sh | bash -s -- both
```

Use `sun` or `earth` instead of `both` if they will live on different machines.

  </TabItem>
  <TabItem value="windows" label="Windows">

```powershell
Invoke-WebRequest https://raw.githubusercontent.com/Ladbaby/TresorBot/main/setup.ps1 -OutFile setup.ps1
.\setup.ps1 -Role Both
```

  </TabItem>
</Tabs>

Binaries land in `~/.local/bin`, configs in `~/.config/tresorbot`. The installer does **not** install Node, install an agent, or start anything — those are the next steps.

:::note Building from source instead?
See [building from source](/docs/dev/install-from-source).
:::

**Checkpoint**

```bash
tresorbot-sun -version && tresorbot-earth -version
```

Both print a version. If the command is not found, `~/.local/bin` is not on your `PATH`.

---

## Step 2 — Start Sun

```bash
cp sun.example.yaml sun.yaml
```

The example file is complete — every field in it is required, and Sun refuses to start if any is empty. Replace the four placeholder values:

```yaml
admin_password: "choose-something-long"
integration_token: "a-different-long-token"
gateway_control_token: "a-third-long-token"
gateway_url: "http://127.0.0.1:11510"   # where your Tresor runs
```

The three secrets must all differ — Sun rejects identical credentials. Leave `bind_addr` on loopback unless you have put TLS in front of it; a non-loopback bind with no `admin_password` is refused.

```bash
./tresorbot-sun --config sun.yaml
```

**Checkpoint**

Open [http://127.0.0.1:11520](http://127.0.0.1:11520) and log in with `admin_password`. You should see an empty **Bots** tab.

---

## Step 3 — Register an Earth

Earth does the work. It dials out to Sun, so it works behind NAT with no port forwarding.

In Sun's dashboard, open **Earth** → name it → <kbd>Issue or rotate credential</kbd>.

You get an **Earth ID** and an **Earth token**. Sun stores only a hash of the token, so **it cannot be shown again** — copy both now. Lost it? Issue a new one; that revokes the old.

Now configure Earth:

```bash
cp earth.example.yaml earth.yaml
```

Replace the two placeholders — that is all Earth needs:

```yaml
runner_id: "the Earth ID from Sun"
runner_token: "the token Sun showed once"
```

The rest of the example file works as-is on a single machine. `bind_addr` stays on loopback; a non-loopback Earth bind needs its own `admin_password`.

```bash
./tresorbot-earth --config earth.yaml
```

**Checkpoint**

Sun's **Earth** tab shows it connected. If it says disconnected, the ID or token is wrong — reissue the credential rather than editing the file repeatedly.

---

## Step 4 — Install an agent

Earth ships with no agent. Install the one you already use.

```bash
tresorbot-earth agent install \
  https://github.com/Ladbaby/TresorBot-agents/releases/download/v1.0.0/pi-1.0.0.json \
  --sha256 <digest-from-digests.txt>

tresorbot-earth agent list
```

`--sha256` is optional and you should use it: without it the download is not checked against anything, and Earth marks the adapter unverified.

**Checkpoint**

`agent list` shows the adapter. Its version is also visible in Sun's **Bots** tab when you choose an adapter for a bot.

:::caution The step people skip
Adapters use **the agent's own** credentials. That means the agent must be able to run **without a human**. A permission prompt inside a bot task has nobody to answer it, and the task will hang or fail.

If Earth runs under systemd, it also does not read your shell profile. Put an API key or a `node` path in the unit's `Environment=` line.
:::

---

## Step 5 — Create a bot

In Sun's **Bots** tab:

1. **Alias** — `personal`
2. **Display name** — whatever you like
3. **Earth** — the one you registered
4. **Agent adapter** — the one you installed

Now configure the **same alias** inside Tresor. TresorBot does not create routes; both sides must agree, and a mismatch is the most common reason a bot never answers.

**Checkpoint**

Talk to `bot/personal` in Tresor. A task appears in Sun's **Bots** tab and reaches `completed`.

---

## You have a working bot

That is a bot with memory that answers you in Tresor. Nothing else is required.

Give it somewhere to be reached from, and something to do on its own:

| Next | Why |
| --- | --- |
| [Telegram](/docs/user/environments/telegram) | Talk to it from your phone. ~10 minutes |
| [Schedules](/docs/user/environments/cron) | A morning brief, without asking |
| [Webhooks](/docs/user/environments/webhook) | A bot that reacts to pull requests |

Before you point a bot at real work, read [Security](/docs/user/security) — it says what a bot can reach and what it explicitly does not defend.

## When it does not work

[Troubleshooting](/docs/user/troubleshooting) is organised by **which step failed**: did the event arrive, did a task run, did the answer leave.

## Running as a service

Once it works in a terminal, make it survive reboots:

```bash
role=sun   # or earth
mkdir -p ~/.config/systemd/user
cat > ~/.config/systemd/user/tresorbot-$role.service <<EOF
[Unit]
Description=TresorBot $role

[Service]
Type=simple
ExecStart="%h/.local/bin/tresorbot-$role" --config "%h/.config/tresorbot/$role.yaml"
WorkingDirectory=%h/.config/tresorbot
Environment="PATH=%h/.local/bin:/usr/local/bin:/usr/bin:/bin"
Restart=on-failure
RestartSec=5

[Install]
WantedBy=default.target
EOF

systemctl --user daemon-reload
systemctl --user enable --now tresorbot-$role.service
journalctl --user -u tresorbot-$role.service -f
```

**The `Environment=` line matters.** A service does not read your shell profile, so an API key or a `node` path that only exists in `.bashrc` will be missing.

## Next step

- [Telegram](/docs/user/environments/telegram) — talk to your bot from your phone
- [Concepts](/docs/user/concepts) — the five words the rest of these docs use
