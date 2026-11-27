---
slug: /dev/workflow
title: Workflow
description: "The edit, install, verify loop for anyone changing an adapter or TresorBot itself."
---

Adapters are not loaded from a source checkout. They are **installed**: packed into a bundle, downloaded, digested and written into a directory Sun or Earth owns.

That shapes the loop. Editing a file in a clone changes nothing until you pack and reinstall.

## Two loops

**Adapters** live in their own repositories and are installed into a running component:

```bash
# in TresorBot-environments
node pack.mjs                       # writes dist/<name>-<version>.json + digests.txt
tresorbot-sun environment install file:///.../dist/telegram-1.0.0.json
tresorbot-sun environment list      # confirms version and digest
```

Restart or reload the component after reinstalling; the host caches manifests.

**Sun and Earth** are Go programs, so the loop is the usual one:

```bash
go build ./... && go test ./...
go build -o tresorbot-sun ./cmd/tresorbot-sun
```

See [building from source](/docs/dev/install-from-source).

## Verify before you install

Both repositories ship a conformance suite that exercises the protocol against the **real host**, not a mock:

```bash
node test/conformance.mjs      # environments
node test/manifest.test.mjs    # manifest and digest checks
```

Run these before packing. They catch the mistakes that cost you time later: an adapter answering a method name that no longer exists, a digest that changed after a repack, a schema the host rejects.

## The digest has to match

`pack.mjs` computes a digest (a SHA-256 fingerprint) over the manifest and the entry module. `install` checks the bundle against the digest you supply.

One consequence worth knowing: **if you repack without reinstalling, the installed copy is out of date**, and you get a verification error rather than wrong behaviour. If a change appears to do nothing, check `environment list` for the version and digest before you debug the code.

## Testing mistakes that look like passes

Two that have bitten this project:

- **A guard that `t.Skip()`s on a stale path looks like a pass.** Any test that silently skips is not a test. Assert on the thing you meant to check, or the suite reports success while checking nothing.
- **Protocol method names are strings.** A rename in Go does not fail a JavaScript test that hard-codes the old spelling; it fails an integration run, late. The conformance suite is the place that catches it, which is why it runs against the real host.

## Where to change what

| You want to | Look at |
| --- | --- |
| Add an environment | `TresorBot-environments/environments/<name>/` |
| Add an agent adapter | `TresorBot-agents/adapters/<name>/` |
| Change the environment host | `internal/environments/hostjs/` |
| Change when events are accepted, or how results are delivered | `internal/environments/` |
| Change which tools the model sees | `internal/bottools/` |
| Change the agent host | `internal/agents/` |

## Next step

- [Environment protocol](/docs/dev/environment-protocol) — the wire methods and adapter lifecycle
