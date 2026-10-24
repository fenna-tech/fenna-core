# fenna-api

API for fenna.tech products, served at **https://api.fenna.tech**. Each product has its own prefix:

| Prefix | Product |
|---|---|
| `/nmd/*` | NavigateMyDay (location groups + delta sync) |

Built with [Hono](https://hono.dev) on Postgres. Runs on Vercel (free Hobby tier), and the same
code also runs on Node, Render, Fly or Railway.

## Local development

```bash
npm install
cp .env.example .env          # set DATABASE_URL
npm run migrate               # creates the nmd schema
npm run dev                   # http://localhost:3001
npm test                      # runs against in-process Postgres (PGlite), no DB needed
```

## Deploy (Vercel + Neon, both free)

1. Create a free Postgres database at neon.tech (or via Vercel → Storage → Neon) and copy its connection string.
2. `npx vercel link`, then add env vars in the Vercel project: `DATABASE_URL` and optionally `GOOGLE_GEOCODING_KEY`.
3. Run migrations against that database: `DATABASE_URL=... npm run migrate`.
4. `npx vercel --prod`.
5. Custom domain: Vercel → Project → Domains → add `api.fenna.tech`, then add the CNAME record
   it shows (`api` → `cname.vercel-dns.com`) at your DNS provider.

`vercel.json` rewrites every path to `api/index.ts`, which hands requests to the Hono app.

## NavigateMyDay API (`/nmd`)

Every request sends `X-Device-Id`. Group routes send `Authorization: Bearer <group token>`.
Writes accept `Idempotency-Key` (safe retries for 24h). Errors look like `{ "error", "code" }`.

| Method | Path | Who | Purpose |
|---|---|---|---|
| POST | `/nmd/sync` | any | Delta sync for all groups: `{ cursor, tokens: { groupId: token } }` |
| POST | `/nmd/groups` | any | Create group: `{ name }` → `{ group, token }` |
| POST | `/nmd/groups/join` | any | `{ code, asViewer? }` → `{ group, token }` |
| POST | `/nmd/groups/restore` | any | Fresh tokens for every group this device is in |
| PATCH | `/nmd/groups/:id` | owner | `{ name?, rotateCode? }` |
| DELETE | `/nmd/groups/:id` | owner | Delete group (soft delete) |
| DELETE | `/nmd/groups/:id/members/me` | editor, viewer | Leave group |
| POST | `/nmd/groups/:id/places` | editor+ | `{ id?, name, address }` (geocoded on the server) |
| PATCH/DELETE | `/nmd/groups/:id/places/:placeId` | editor+ | |
| POST | `/nmd/groups/:id/events` | editor+ | `{ id?, title, address, startsAt, endsAt }` |
| PATCH/DELETE | `/nmd/groups/:id/events/:eventId` | editor+ | |
| PUT | `/nmd/groups/:id/daysheet/:date` | editor+ | `{ eventIds }` for `YYYY-MM-DD` |
| GET | `/health` | | DB check |

### How sync works

- Every row has a `change_seq` from one global Postgres sequence, set by a trigger on each
  insert, update and soft delete. The cursor is the highest `change_seq` the client has seen.
- Groups the device joined since the cursor get a full snapshot. Other groups get only changed
  rows, and deletes go in `deleted`. Tokens that no longer match an active membership go in `revoked`.
- Pages hold 500 rows per table. `hasMore: true` means "call again with the returned cursor".
- An unreadable cursor returns `410`, and the client restarts with `cursor: null`.
- Known limit: a write that commits slightly after a later write could be missed by a sync that
  runs in between. Writes are single-statement and the app syncs after every write, so the
  window is milliseconds. If it ever matters, switch the cursor to `pg_snapshot_xmin`.

Full contract: `NavigateMyDay/docs/groups-sync-api.md`.
