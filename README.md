# archipelago

Ray's public facing apps and scripts. Separate islands, one landmass.

## Layout

```
apps/
  poe2-tools/   Path of Exile 2 tool suite
  portfolio/    Personal portfolio
  blog/         Blog, RSS, and Ax-a-Day
packages/
  e2e/          Shared Playwright fixtures (@archipelago/e2e)
```

## Workflows

- `.github/workflows/` — CI definitions, local refs only
- `.github/actions/` — composite actions

## Commands

```sh
npm install                  # install all workspaces
npm run verify               # all apps
npm run verify -w apps/blog  # single app
```

## Status

- [x] Phase 1: skeleton; three apps with full git history; root workspace install
- [x] Phase 2: tooling unification — root biome.json (2-space, double quotes,
      semicolons), shared devDeps hoisted, tsconfig.base.json, packages/e2e
      shared fixtures, per-app reformats in isolated commits
- [x] Phase 3: monorepo CI — local composite actions; matrix
      verify/acceptance/lighthouse/regression/deploy; release + canary
      machinery dropped
- [ ] Phase 4: Railway cutover (needs per-app project/service vars +
      `RAILWAY_TOKEN_<APP>` secrets, `LHCI_GITHUB_APP_TOKEN`)
- [ ] Phase 5: post-cutover cleanup (archive old repos after domain flip)
