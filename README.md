# fenna.tech

Unified Next.js application for the [fenna.tech](https://fenna.tech) company site, apps catalog, product documentation, and product APIs.

## Routes on fenna.tech

| Path | Purpose |
| --- | --- |
| `/` | Company landing page |
| `/apps` | Catalog of fenna software |
| `/apps/install` | Download / beta cards for apps you can install |
| `/apps/navigate` | Redirects to `/apps/navigate/docs` |
| `/apps/navigate/docs` | Plain-language landing & Google OAuth brand identity page for NavigateMyDay |
| `/apps/navigate/install` | Redirects to NavigateMyDay on TestFlight (aliased at `/apps/navigate/beta`) |
| `/apps/navigate/privacy` | NavigateMyDay Privacy Policy |
| `/apps/navigate/terms` | NavigateMyDay Terms of Use |
| `/apps/upload` | Plain-language landing page for the Secure Upload Portal |
| `/apps/upload/docs` | Public product docs (customer-facing) |
| `/apps/upload/dda` | Redirects to [upload.develop.bc.ca/docs](https://upload.develop.bc.ca/docs) (admin sign-in) |
| `/api/nmd/*` | NavigateMyDay location-groups + delta-sync API |
| `/api/health` | Database health check |

Legacy paths (`/install`, `/navigate/*`, `/navigatemyday/*`, `/secure-upload-portal/*`, `/dda/*`) permanently redirect to their `/apps/*` counterparts, and `next.config.mjs` includes host-based rewrites so requests to `api.fenna.tech/*` or `apps.fenna.tech/` continue to work if attached to the same Vercel project.

## NavigateMyDay API (`/api/nmd`)

Built with [Hono](https://hono.dev) on Postgres (`postgres.js`) and served via Next.js Route Handlers at `src/app/api/[[...route]]/route.ts`.

Every request sends `X-Device-Id`. Group routes send `Authorization: Bearer <group token>`. Writes accept `Idempotency-Key` (safe retries for 24h). Errors look like `{ "error", "code" }`; the codes and behavior notes are in [docs/nmd-api.md](docs/nmd-api.md).

| Method | Path | Who | Purpose |
|---|---|---|---|
| POST | `/api/nmd/sync` | any | Delta sync for all groups: `{ cursor, tokens: { groupId: token } }` |
| POST | `/api/nmd/groups` | any | Create group: `{ name, deviceName? \| provider + idToken }` → `{ group, token }` |
| POST | `/api/nmd/groups/join` | any | `{ code, asViewer?, deviceName? \| provider + idToken }` → `{ group, token }`. Errors: 404 `invalid_code`, 403 `join_blocked`, 429 `rate_limited` ([details](docs/nmd-api.md)) |
| POST | `/api/nmd/groups/restore` | any | Fresh tokens for every group this device is in |
| PATCH | `/api/nmd/groups/:id` | owner | `{ name?, rotateCode? }` |
| DELETE | `/api/nmd/groups/:id` | owner | Delete group (soft delete) |
| DELETE | `/api/nmd/groups/:id/members/me` | editor, viewer | Leave group |
| PATCH | `/api/nmd/groups/:id/members/me` | any member | Set device name or attach a verified account |
| GET | `/api/nmd/groups/:id/members` | owner | Members: name, verified account, role, joined |
| DELETE | `/api/nmd/groups/:id/members/:memberId` | owner | Revoke a device (it can't rejoin by device or account) |
| POST | `/api/nmd/groups/:id/places` | editor+ | `{ id?, name, address }` (geocoded on the server) |
| PATCH/DELETE | `/api/nmd/groups/:id/places/:placeId` | editor+ | |
| POST | `/api/nmd/groups/:id/events` | editor+ | `{ id?, title, address, startsAt, endsAt }` |
| PATCH/DELETE | `/api/nmd/groups/:id/events/:eventId` | editor+ | |
| PUT | `/api/nmd/groups/:id/daysheet/:date` | editor+ | `{ eventIds }` for `YYYY-MM-DD` |
| GET | `/api/nmd/eta` | any | `?from=<lat>,<lng>&to=<lat>,<lng>&mode=driving\|walking\|cycling` → `{ minutes, distance_m, traffic, source }` via openrouteservice ([details](docs/nmd-api.md#get-apinmdeta)) |
| GET | `/api/health` | | DB check |

## Local development

```bash
npm install
cp .env.example .env.local    # set DATABASE_URL (and optionally GOOGLE_GEOCODING_KEY)
npm run migrate               # creates the nmd schema in Postgres
npm run dev                   # http://localhost:3000
npm test                      # runs API tests against in-process Postgres (PGlite), no DB needed
```

## Build & Verify

```bash
npm run build
npm run typecheck
npm run lint
npm test
```

Docs search is indexed with Pagefind via the `postbuild` script.

## Deploy (Single Vercel Project)

Deploy **one** Vercel project from the repository root (`/`):

1. Set **Root Directory** to `.` (default) in Vercel Project Settings.
2. Add environment variables in Vercel: `DATABASE_URL`; `ORS_API_KEY` (for `/api/nmd/eta`); `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (shared `/eta` rate limits; optional, falls back to per-instance counters); and optionally `GOOGLE_GEOCODING_KEY`, `GOOGLE_CLIENT_IDS`, `MICROSOFT_CLIENT_IDS`.
3. Attach `fenna.tech` (and optionally `apps.fenna.tech` / `api.fenna.tech` for backward-compatible redirects/rewrites) under **Project → Domains**.

### One-time move from the old portal DB

`scripts/migrate-from-portal.ts` copies groups, memberships, places, events, and day sheets from the old portal's Postgres into the `nmd` schema (read-only on the source DB):

```bash
export OLD_DATABASE_URL=...
export DATABASE_URL=...

npm run migrate:portal -- --inspect
npm run migrate:portal
npm run migrate:portal -- --apply --geocode
```

## Stack

- Next.js 16 (App Router) + TypeScript
- Hono + Postgres (`postgres.js`) for `/api/*`
- Tailwind CSS 4
- Framer Motion + Lucide icons
- Nextra 4.5 docs theme + Pagefind search (`/apps/upload/docs`)

> Nextra is **exact-pinned to 4.5.1** (not `^4.5.1`). Version 4.6.x breaks docs prerender under Zod 4.4 (`Layout` children validation). A root `overrides` entry keeps installs honest on Vercel.

## Brand

The mark is a lowercase **f** whose terminal unfurls like a fern fiddlehead — a nod to *fenna* and the green fauna palette. Master vectors live in `brand/`. Regenerate derived assets with:

```bash
node scripts/generate-brand.mjs
```
