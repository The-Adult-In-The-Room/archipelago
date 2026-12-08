# archipelago

Ray's public facing apps and scripts. Separate islands, one landmass.

## Layout

```
apps/
  poe2-tools/   Path of Exile 2 tool suite
  portfolio/    Personal portfolio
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
