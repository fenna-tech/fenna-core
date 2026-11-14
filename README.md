# fenna.tech

Monorepo for the fenna.tech company site, apps portal, and product APIs.

| Domain | App | Local |
| --- | --- | --- |
| [fenna.tech](https://fenna.tech) | `apps/web` | http://localhost:3000 |
| [apps.fenna.tech](https://apps.fenna.tech) | `apps/portal` | http://localhost:3001 |
| [api.fenna.tech](https://api.fenna.tech) | `apps/api` | http://localhost:3002 |

## Routes on apps.fenna.tech

| Path | Purpose |
| --- | --- |
| `/` | Catalog of fenna software |
| `/install` | Download / beta cards for apps you can install |
| `/secure-upload-portal` | Plain-language landing page for the secure upload portal |
| `/secure-upload-portal/docs` | Public product docs (customer-facing) |
| `/secure-upload-portal/dda` | Redirects to [upload.develop.bc.ca/docs](https://upload.develop.bc.ca/docs) (admin sign-in) |
| `/navigate` | Plain-language landing page for NavigateMyDay (WIP) |
| `/api/navigate/*` | Location-group API used by the NavigateMyDay iOS app |

### NavigateMyDay location groups API

Persists to **Neon Postgres** when `DATABASE_URL` is set (preferred). Falls back to a local JSON file only if it is missing.

```bash
# apps/portal/.env.local
DATABASE_URL=postgresql://...

# create tables (once)
cd apps/portal && npx tsx src/lib/navigate/migrate.ts

npm run dev:portal
```

The iOS app talks to `https://apps.fenna.tech/api/navigate` by default. To point it at
this local server instead, set its `NavigateAPIBaseURL` Info.plist key to
`http://127.0.0.1:3001/api/navigate`.

Also add `DATABASE_URL` to the **Vercel portal** project env (Production + Preview), then redeploy `apps.fenna.tech`.

## Develop

```bash
# from repo root
npm install

# company landing
npm run dev:web

# apps portal + docs (separate terminal)
npm run dev:portal

# product API (separate terminal)
npm run dev:api
```

## Build & Test

```bash
npm run build:web
npm run build:portal
npm run typecheck:api
npm run test:api
```

Portal docs search is indexed with Pagefind via the `postbuild` script.

## Deploy / DNS

Deploy **three** Vercel (or similar) projects from this repo:

1. **web** → root directory `apps/web` → attach `fenna.tech` (+ `www` if desired)
2. **portal** → root directory `apps/portal` → attach `apps.fenna.tech`
3. **api** → root directory `apps/api` → attach `api.fenna.tech` (see `apps/api/README.md` for env vars and migrations)

Point DNS accordingly (A/CNAME records to each deployment). No middleware subdomain rewrite is required.

### Lockfile note

Only the **root** `package-lock.json` should exist — no per-app lockfiles. Tailwind 4 pulls native binaries (`lightningcss`, `@tailwindcss/oxide`), and the lockfile must record every platform variant or Linux CI builds fail with `Cannot find module '../lightningcss.linux-x64-gnu.node'`.

If that happens, regenerate from a clean slate rather than hand-editing:

```bash
rm -rf node_modules apps/*/node_modules package-lock.json
npm install
rg -o '"node_modules/lightningcss-linux-x64-gnu"' package-lock.json  # must match
```

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Framer Motion + Lucide icons
- Nextra 4.5 docs theme + Pagefind search (`apps/portal`)

> Nextra is **exact-pinned to 4.5.1** (not `^4.5.1`). Version 4.6.x breaks docs prerender under Zod 4.4 (`Layout` children validation). A root `overrides` entry keeps installs honest on Vercel. Bump when a fixed Nextra release ships.

## Content

Friendly upload portal docs live in `apps/portal/content/`. Edit the MDX files and the sidebar order in `_meta.js`.

## Brand

The mark is a lowercase **f** whose terminal unfurls like a fern fiddlehead — a nod to *fenna* and the green fauna palette. It's monoline, so it stays legible down to 16px.

| Colour | Hex |
| --- | --- |
| Forest | `#1F3D2B` |
| Moss | `#5F8F6B` |
| Cream | `#F4F1EA` |

Master vectors live in `brand/`. Every derived asset is generated from one path definition:

```bash
node scripts/generate-brand.mjs
```

That writes, for each app:

| Asset | Location |
| --- | --- |
| `favicon.ico` (16/32/48) | `src/app/` |
| `icon.svg` | `src/app/` |
| `apple-icon.png` (180) | `src/app/` |
| `opengraph-image.png` (1200×630) | `src/app/` |
| PWA + maskable icons | `public/` |

Next.js picks these up automatically via file conventions; `app/manifest.ts` wires the PWA icons. In React, use `<LogoMark />` / `<LogoTile />` from `src/components/logo.tsx` — it inherits `currentColor`.

If you change the mark, update both `scripts/generate-brand.mjs` and the two `logo.tsx` components, then re-run the generator.
