# archipelago

Ray's public-facing apps. Separate islands, one landmass.

One npm-workspaces monorepo, three production apps, one Railway project. Merged in Dec 2026 from the standalone [blog](https://github.com/The-Adult-In-The-Room/blog), [portfolio](https://github.com/The-Adult-In-The-Room/portfolio), and [poe2-tools](https://github.com/The-Adult-In-The-Room/poe2-tools) repos — full git history came along, and all three are archived now (see [History](#history)).

## The islands

| App            | URL                                          | What it is                                             |
| -------------- | -------------------------------------------- | ------------------------------------------------------ |
| **poe2-tools** | [poe2.rcox.dev](https://poe2.rcox.dev)       | Path of Exile 2 tool suite — weapon DPS calculator, live currency rates |
| **portfolio**  | [rcox.dev](https://rcox.dev)                 | Personal portfolio                                     |
| **blog**       | [its-giving-winning.com](https://its-giving-winning.com) | Blog, RSS, and Ax-a-Day                    |

Support stack, same Railway project: Postgres, Valkey, and a self-hosted [umami](https://umami.is) instance every app reports to.

## Layout

```
apps/
  poe2-tools/      PoE2 tool suite
  portfolio/       Personal portfolio
  blog/            Blog, RSS, and Ax-a-Day
packages/
  e2e/             Shared Playwright fixtures (@archipelago/e2e)
.railway/
  railway.ts       Railway IaC — the project's single source of truth
.github/
  workflows/       verify, deploy, regression, dependabot-auto-merge
  actions/         composite actions (setup-node, playwright-test)
docs/              Consumer guide + troubleshooting (ported from ci-workflows)
```

## Develop

```sh
npm install                  # one lockfile, shared devDeps hoisted
npm run verify               # lint + typecheck + unit tests, all apps
npm run verify -w apps/blog  # single app
npm run dev -w apps/blog     # local dev server
```

E2E per app (Playwright, shared fixtures from `@archipelago/e2e`): `test:e2e:smoke`, `test:e2e:acceptance`, `test:e2e:regression`.

## CI/CD

- **verify** (PRs + pushes): `lint-and-test` across all three apps, Playwright `acceptance`, `lighthouse`, aggregated `verify`
- **deploy** (push to main, path-filtered): builds only the affected apps, ships to Railway, smoke-tests the live URLs, rolls back on failure
- **regression** (scheduled): full e2e matrix across all three apps
- **dependabot-auto-merge**: grouped dependency PRs merge once verify is green, then dispatch the deploy themselves — a `GITHUB_TOKEN` merge can't fire `on: push`, so the dispatch closes that gap

## Infrastructure

One Railway project (`archipelago`), declared in [`.railway/railway.ts`](.railway/railway.ts) via Railway's config-as-code. Services, custom domains, CDN, and volumes all live in the file: `railway config plan` / `railway config apply` is how config ships, and dashboard edits to declared values get reconciled back on the next apply.

## History

Merged from three standalone repos with `git filter-repo` — each app's history lives under `apps/<name>/`. Tags were deliberately not imported (they collide across repos).

- blog → [`apps/blog/`](apps/blog)
- portfolio → [`apps/portfolio/`](apps/portfolio)
- poe2-tools → [`apps/poe2-tools/`](apps/poe2-tools)
- [ci-workflows](https://github.com/The-Adult-In-The-Room/ci-workflows) → workflows and composite actions folded into [`.github/`](.github/workflows); release / canary / versioning machinery retired. Its tags still serve `uses: ...@v5.0.0` for external consumers.

All four old repos are archived (read-only; issues and tags intact). The migration tracked in issues #1–7 — closed Dec 2026.
