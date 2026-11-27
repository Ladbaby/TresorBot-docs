---
slug: /dev/install-from-source
title: Building from source
description: "Compile Sun and Earth yourself, and what the install script does that a build does not."
---

Both components are Go programs. Building them is one command each.

## Build

```bash
git clone https://github.com/Ladbaby/TresorBot
cd TresorBot

go build -o tresorbot-sun   ./cmd/tresorbot-sun
go build -o tresorbot-earth ./cmd/tresorbot-earth
```

Requires **Go 1.26** or newer, as declared in `go.mod`.

Verify they run:

```bash
./tresorbot-sun -version
./tresorbot-earth -version
```

`-config` is a startup flag, not a version flag: `-version` alone prints and exits.

## What a build does not do

The prebuilt installers do things a `go build` does not, so expect to do them by hand:

- put the binaries somewhere on `PATH` (the installer uses `~/.local/bin`),
- back up a replaced binary,
- place example configs in `~/.config/tresorbot`,
- verify a downloaded checksum.

None of that is required to run. It is what makes an upgrade reversible.

## Run

```bash
cp sun.example.yaml sun.yaml
./tresorbot-sun --config sun.yaml
```

Same for Earth with `earth.example.yaml`. See [Install](/docs/user/getting-started) for what belongs in each file.

## Development loop

Before a change is worth building an image for, the fast checks are:

```bash
gofmt -l .          # should print nothing
go vet ./...
go test ./...
```

`gofmt -l .` printing a file means it is not formatted; fix with `gofmt -w <file>`.

## Node is still required

Compiling Go does not remove the Node dependency:

- **Sun** needs Node if you enable environments.
- **Earth** needs Node to run agent adapters.

Sun fails soft — if Node is missing it starts anyway and environments are simply unavailable. Earth needs it for any real work.

## Next

- [Workflow](/docs/dev/workflow) — the adapter edit, install and verify loop
- [Authoring an environment](/docs/dev/authoring-environment)
- [Authoring an agent](/docs/dev/authoring-agent)
