# fenna.tech

This is the code for [fenna.tech](https://fenna.tech), the website for fenna's apps. It also runs the server API for NavigateMyDay.

## The apps

- **kineō** keeps visit notes and invoices for physiotherapists, on computer and phone, and works offline. [fenna.tech/apps/kineo](https://fenna.tech/apps/kineo)
- **NavigateMyDay** puts your calendar stops and regular locations one tap from directions on iPhone, and lets a team share places. [fenna.tech/apps/navigate](https://fenna.tech/apps/navigate)
- **Secure Upload Portal** collects sensitive files through single-use links and saves them to an organization's cloud storage. [fenna.tech/apps/upload](https://fenna.tech/apps/upload)

Each app has its privacy policy and terms at `/apps/<app>/privacy` and `/apps/<app>/terms`. Downloads and betas are listed at [fenna.tech/apps/install](https://fenna.tech/apps/install).

## NavigateMyDay API

The app talks to the API at `/api/nmd`. Routes, error codes and examples are in [docs/nmd-api.md](docs/nmd-api.md).

## Running it locally

You need Node.js and, for the API, a Postgres database.

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000. To use the API, put `DATABASE_URL` in `.env.local` and run `npm run migrate` once to create the tables.

Tests run against an in-memory Postgres, so they don't need a database:

```bash
npm test
npm run typecheck
npm run lint
```

## Built with

Next.js, TypeScript, Tailwind CSS, Hono and Postgres. It's hosted on Vercel.

The logo is a lowercase **f** whose tail curls like a fern fiddlehead. `node scripts/generate-brand.mjs` rebuilds the icons and social images.
