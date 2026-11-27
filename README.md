# TresorBot Docs

Documentation for [TresorBot](https://github.com/Ladbaby/TresorBot), its agent adapters and its environments.

## What is in here

The guides are organised as three separate documentation instances, because a growing catalogue does not belong in one long sidebar:

| Instance | Path | Contents |
| --- | --- | --- |
| **Guide** | `docs/` | Concepts, install, security, troubleshooting, walkthroughs |
| **Environments** | `environments/` | One page per environment, plus how to write one |
| **Agents** | `agents/` | One page per agent adapter, plus how to write one |

Adding the twentieth environment means adding a file and one sidebar line — not re-cutting a shared page.

## Working on the docs

```bash
npm install
npm run start     # local dev server with hot reload
npm run build     # static site into build/
npm run serve     # preview the built site
npm run typecheck # what CI runs before building
```

Node 20 or newer.

## Conventions

- **One page per environment and per adapter.** A page carries its settings table, its behaviour, and the things that surprise people.
- **Frontmatter `description` must be a quoted string.** An unquoted value containing a colon breaks the YAML parser and fails the build.
- **Links are checked.** `onBrokenLinks` is `throw`, so renaming a page without updating links fails CI rather than shipping a dead link.
- **No `<https://…>` autolinks.** MDX parses them as JSX. Use `[text](url)` instead.
- **Verify numbers against the code** before documenting a limit, default or status code. A wrong default is worse than no documentation, because it is believed.

## Deployment

Pushes to `main` build and deploy to GitHub Pages via `.github/workflows/pages.yml`.

Two things must be true in the repository settings:

1. **Settings → Pages → Source: GitHub Actions.**
2. The `projectName` in `docusaurus.config.ts` matches the repository name, since `baseUrl` is derived from it.
