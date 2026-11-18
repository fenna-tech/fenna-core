# NavigateMyDay API (`/api/nmd/*`)

Source of truth for the NavigateMyDay mobile app's server API. Routes live in `src/api/nmd/` (Hono, mounted by the catch-all at `src/app/api/[[...route]]/route.ts`). The route table is in the [README](../README.md#navigatemyday-api-apinmd); this file covers error codes and behavior.

## Conventions

- Every request sends `X-Device-Id`, a trimmed string of 8 to 128 characters. Otherwise: `400 bad_request`.
- Group routes also send `Authorization: Bearer <group token>`.
- Writes may send `Idempotency-Key` (see [Idempotency](#idempotency)).
- Errors are always `{ "error": "<message>", "code": "<machine_code>" }`. Switch on `code`, not on `error`.

| `code` | Typical status | Meaning |
| --- | --- | --- |
| `bad_request` | 400 | Missing or malformed input, including `X-Device-Id` |
| `unauthorized` | 401 | Missing, invalid, replaced or unverifiable token |
| `forbidden` | 403 | Valid token, insufficient role |
| `not_found` | 404 | Unknown route, place, event or member; group was deleted |
| `conflict` | 409 | Owner tried to leave or remove themself |
| `gone` | 410 | `/sync` cursor is invalid; resync from scratch |
| `server` | 500 | Unhandled error |
| `invalid_code` | 404 | `/groups/join`: no live group has that join code |
| `join_blocked` | 403 | `/groups/join`: this device or account was removed from the group |
| `rate_limited` | 429 | Too many requests; see `Retry-After` |

## POST /api/nmd/groups/join

Request: `{ "code": "K7M2QX", "asViewer"?: boolean, "deviceName"?: string, "provider"?: "google"|"microsoft", "idToken"?: string }`. `code` is case- and spacing-insensitive. Either `deviceName` or `provider` + `idToken` is required.

| Situation | Status | `code` |
| --- | --- | --- |
| Joined, or already an active member | 200 | none (success body) |
| Code unknown, rotated, or its group was deleted | 404 | `invalid_code` |
| Device removed by the owner, or same verified account removed on another device | 403 | `join_blocked` |
| Rate limited (only when a limiter is configured; see below) | 429 | `rate_limited` + `Retry-After` |
| Bad body, missing `deviceName`/account, bad `X-Device-Id` | 400 | `bad_request` |
| `idToken` fails verification | 401 | `unauthorized` |

Join codes have no time-based expiry. A code stops working when the owner rotates it (`PATCH /groups/:id` with `rotateCode`) or deletes the group; both read as `invalid_code`.

Success (also the answer for an already active member; the old behavior is unchanged):

```http
POST /api/nmd/groups/join
X-Device-Id: 5d7c1f0e-8a52-4c3b-9a67-0b2e6f1d4a10

{ "code": "k7m 2qx", "deviceName": "Mom's iPad" }

200 OK
{ "group": { "id": "…", "name": "Mom's care", "role": "editor", "updatedAt": "…" }, "token": "<new token>", "changeSeq": "412" }
```

Already an active member: same `200` body shape, with no error `code`. The device keeps its existing role (`asViewer` never demotes, and an owner stays owner and still sees `joinCode`), and receives a new `token`; the previous token stops working.

```http
404 Not Found
{ "error": "No group matches that code.", "code": "invalid_code" }

403 Forbidden
{ "error": "The owner removed this device from the group.", "code": "join_blocked" }

429 Too Many Requests
Retry-After: 42
{ "error": "Too many requests. Try again shortly.", "code": "rate_limited" }
```

A member who left on their own (not removed by the owner) can rejoin; only owner removal blocks.

## Behavior reference

Answers below come from the code, not from intent.

**(a) Rate limits and the 429 body.** No `/api/nmd/*` route is rate limited by default in this repo. `/groups/join` accepts an injected limiter (`joinLimiter` in `createApp`, see `src/api/nmd/ratelimit.ts`) that produces the 429 below; none is wired in production, so join never returns 429 today. Any platform-level limiting (for example a Vercel firewall rule) is outside the repo and not visible here. The 429 body is always `{ "error": "Too many requests. Try again shortly.", "code": "rate_limited" }` with a `Retry-After` header in whole seconds.

**(b) Which routes can return 410 `gone`.** Only `POST /api/nmd/sync`, when `cursor` is not a valid cursor (`decodeCursor` in `src/api/nmd/util.ts`). Nothing else emits 410. A stored 410 is replayable through the idempotency store like any other status below 500.

**(c) Invalid or expired token on `/sync`.** Not a 401. The response is `200`, and the group id appears in `revoked`. This covers a bogus token, a token replaced by `/groups/restore` or a re-join, a token sent for the wrong group, a group the device left, and a device the owner removed. (`401 unauthorized` is what the per-group routes return for the same tokens.) A deleted group whose token is still valid appears in `deleted.groups`, not `revoked`.

**(d) Token lifetime and `restore`.** Tokens have no expiry. Each is 32 random bytes, stored only as a SHA-256 hash, and stays valid until it is replaced or the membership ends (the member leaves, the owner removes the device, or the group is deleted). `POST /groups/restore` issues a fresh token for every group the device belongs to and invalidates the old ones. Re-joining a group you are already in does the same for that group.

**(e) Idempotency and 401/403.** Yes. The store replays any answer with a status below 500, so 400, 401, 403, 404, 409 and 410 are replayed for the same `X-Device-Id` + `Idempotency-Key`; 5xx answers are never stored, so those retry for real. Consequence: if the first try failed with 401 and the app retries with a refreshed token under the same key, it gets the stored 401 back. Use a new key after fixing the cause. A missing or invalid `X-Device-Id` is rejected before the store, so it is never stored. See [Idempotency](#idempotency) for scope.

## Idempotency

- Applies to non-GET requests that carry `Idempotency-Key`. The first response (status and JSON body) is stored under `(X-Device-Id, Idempotency-Key)` and replayed on a repeat.
- The key is not scoped to the method, path or body: reusing one key on a different request replays the first response.
- Rows older than 24 hours are pruned on roughly 1% of writes; the replay lookup does not check age, so treat 24 hours as a floor, not an exact expiry.
