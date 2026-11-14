# fenna.tech

Monorepo for the fenna.tech company site and apps portal.

| Domain | App | Local |
| --- | --- | --- |
| [fenna.tech](https://fenna.tech) | `apps/web` | http://localhost:3000 |
| [apps.fenna.tech](https://apps.fenna.tech) | `apps/portal` | http://localhost:3001 |

## Routes on apps.fenna.tech

| Path | Purpose |
| --- | --- |
| `/` | Catalog of fenna software |
| `/install` | Download / beta cards for apps you can install |
| `/secure-upload-portal` | Plain-language landing page for the secure upload portal |
| `/secure-upload-portal/docs` | Public product docs (customer-facing) |
| `/secure-upload-portal/dda` | Redirects to [upload.develop.bc.ca/docs](https://upload.develop.bc.ca/docs) (admin sign-in) |
| `/navigate` | Plain-language landing page for NavigateMyDay (WIP) |

## Develop

```bash
# from repo root
npm install

# company landing
npm run dev:web

# apps portal + docs (separate terminal)
npm run dev:portal
```

## Build

```bash
npm run build:web
npm run build:portal
```

Portal docs search is indexed with Pagefind via the `postbuild` script.

## Deploy / DNS

Deploy **two** Vercel (or similar) projects from this repo:

1. **web** → root directory `apps/web` → attach `fenna.tech` (+ `www` if desired)
2. **portal** → root directory `apps/portal` → attach `apps.fenna.tech`

Point DNS accordingly (A/CNAME records to each deployment). No middleware subdomain rewrite is required.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Framer Motion + Lucide icons
- Nextra 4 docs theme + Pagefind search (`apps/portal`)

## Content

Friendly upload portal docs live in `apps/portal/content/`. Edit the MDX files and the sidebar order in `_meta.js`.
