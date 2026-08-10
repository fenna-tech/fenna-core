/**
 * NavigateMyDay location-group API
 *
 * Storage:
 * - DATABASE_URL set → Neon Postgres (production / shared)
 * - otherwise → apps/portal/data/navigate-store.json (local only)
 *
 * Migrate: npx tsx src/lib/navigate/migrate.ts
 * Base path: /api/navigate
 *
 * Key routes:
 * - POST   /groups                  create group (owner = deviceId)
 * - POST   /groups/join             join by share code
 * - POST   /groups/restore          rehydrate memberships + fresh tokens by deviceId
 * - GET    /groups/:id              group detail (Bearer token + X-Device-Id)
 * - DELETE /groups/:id              owner → destroy group; member → leave only
 * - PATCH  /groups/:id              { action: "rotate_code" } (owner)
 */

export {};
