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
| `conflict` | 409 | Owner tried to leave or remove themself; a place or event `id` the client chose is already taken |
| `gone` | 410 | `/sync` cursor is invalid; resync from scratch |
| `server` | 500 | Unhandled error |
| `invalid_code` | 404 | `/groups/join`: no live group has that join code |
| `join_blocked` | 403 | `/groups/join`: this device or account was removed from the group |
| `rate_limited` | 429 | Too many requests; see `Retry-After` |
| `no_route` | 404 | `/eta`: ORS found no route or no routable point |
| `unsupported_mode` | 422 | `/eta`: `mode=transit` |
| `too_far` | 422 | `/eta`: points are too far apart |
| `upstream` | 502 | `/eta`: routing provider failed, timed out or sent a bad body |
| `upstream_busy` | 503 | `/eta`: routing provider is rate limiting us; see `Retry-After` |
| `method_not_allowed` | 405 | `/eta`: any method other than GET (`Allow: GET`) |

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

**(a) Rate limits and the 429 body.** `GET /api/nmd/eta` allows 60 requests per 10 minutes per `X-Device-Id` and 120 per 10 minutes per client IP (both must pass). `POST /api/nmd/groups/join` allows 20 attempts per 10 minutes per device and 60 per IP, so join codes can't be guessed by brute force. Both share counts across instances through Upstash when it is configured, and fall back to per-instance counters otherwise. Every other `/api/nmd/*` route has no limit in this repo. Platform-level limiting (for example a Vercel firewall rule) is outside the repo and not visible here. The 429 body is always `{ "error": "Too many requests. Try again shortly.", "code": "rate_limited" }` with `Retry-After` in whole seconds (at least 1). Details for eta are under [GET /api/nmd/eta](#get-apinmdeta).

**(b) Which routes can return 410 `gone`.** Only `POST /api/nmd/sync`, when `cursor` is not a valid cursor (`decodeCursor` in `src/api/nmd/util.ts`). Nothing else emits 410. A stored 410 is replayable through the idempotency store like any other status below 500.

**(c) Invalid or expired token on `/sync`.** Not a 401. The response is `200`, and the group id appears in `revoked`. This covers a bogus token, a token replaced by `/groups/restore` or a re-join, a token sent for the wrong group, a group the device left, and a device the owner removed. (`401 unauthorized` is what the per-group routes return for the same tokens.) A deleted group whose token is still valid appears in `deleted.groups`, not `revoked`.

**(d) Token lifetime and `restore`.** Tokens have no expiry. Each is 32 random bytes, stored only as a SHA-256 hash, and stays valid until it is replaced or the membership ends (the member leaves, the owner removes the device, or the group is deleted). `POST /groups/restore` issues a fresh token for every group the device belongs to and invalidates the old ones. Re-joining a group you are already in does the same for that group.

**(e) Idempotency and 401/403.** Yes. The store replays answers for the same `X-Device-Id` + `Idempotency-Key`, so 400, 401, 403, 404, 409 and 410 are replayed. It does not store 5xx answers or the "try again later" statuses 408, 425 and 429 (a stored 429 would have no `Retry-After` and would pin the caller to it), so those retry for real. Consequence: if the first try failed with 401 and the app retries with a refreshed token under the same key, it gets the stored 401 back. Use a new key after fixing the cause. A missing or invalid `X-Device-Id` is rejected before the store, so it is never stored. See [Idempotency](#idempotency) for scope.

## Idempotency

- Applies to non-GET requests that carry `Idempotency-Key`. The first response (status and JSON body) is stored under `(X-Device-Id, Idempotency-Key)` and replayed on a repeat. Responses with status 408, 425, 429 or 5xx are not stored.
- The key is not scoped to the method, path or body: reusing one key on a different request replays the first response.
- Rows older than 24 hours are pruned on roughly 1% of writes; the replay lookup does not check age, so treat 24 hours as a floor, not an exact expiry.

## GET /api/nmd/eta

Travel time and distance between two points, from openrouteservice (ORS). Implemented in `src/api/nmd/eta.ts`, served by `src/app/api/nmd/eta/route.ts` (a dedicated route file; it wins over the catch-all).

Query:

| Param | Format |
| --- | --- |
| `from`, `to` | `<lat>,<lng>`, decimal degrees, lat in [-90, 90], lng in [-180, 180] |
| `mode` | `driving`, `walking` or `cycling`, case-insensitive (`driving-car`, `foot-walking`, `cycling-regular` upstream) |

Headers: `X-Device-Id` (same rule as everywhere: trimmed, 8 to 128 characters). No bearer token. Note that a missing or invalid device id is `401 unauthorized` here, while the other `/api/nmd/*` routes answer `400 bad_request`.

Behavior:

- Coordinates are rounded to 4 decimals (about 11 m) before the ORS call and before the cache key is built.
- If `from` and `to` are the same point after rounding, the answer is zeros and ORS is not called.
- If the haversine distance is over 500 km, the answer is `422 too_far` and ORS is not called. ORS error 2004 (its own distance limit, for example long walking routes) is also `422 too_far`.
- ORS is called as `POST https://api.openrouteservice.org/v2/directions/{profile}` with `[lng, lat]` coordinates, the key from `ORS_API_KEY` in the `Authorization` header, and an 8 second timeout. The key and any upstream text are never logged or returned.
- `traffic` is always `false` and `source` is always `"ors"`. `minutes` is `ceil(duration_s / 60)`, `distance_m` is rounded.
- Successful results are also kept in an in-memory cache (2 minutes, per server instance, keyed by profile and rounded coordinates). Errors are not cached.
- `200` sends `Cache-Control: private, max-age=120`. Every error sends `Cache-Control: no-store`.
- Order of checks: device id (401), rate limit (429), parameters (400, 422 `unsupported_mode`), same point (200), distance (422 `too_far`), cache, ORS call.

| Status | `code` | When |
| --- | --- | --- |
| 200 | none | Route found, or same point after rounding |
| 400 | `bad_request` | `from`, `to` or `mode` missing or malformed, out of range, or unknown mode (anything other than `driving`, `walking`, `cycling`, `transit`, including names like `constructor`) |
| 401 | `unauthorized` | `X-Device-Id` missing or invalid |
| 404 | `no_route` | ORS found no route or no routable point (ORS error 2009 or 2010, or an ORS 404) |
| 405 | `method_not_allowed` | Any method other than GET; `Allow: GET` |
| 422 | `unsupported_mode` | `mode=transit` |
| 422 | `too_far` | More than 500 km apart, or ORS error 2004 |
| 429 | `rate_limited` | Over 60 per 10 minutes per device or 120 per 10 minutes per IP; `Retry-After` set |
| 500 | `server` | Anything unhandled, including `ORS_API_KEY` not set |
| 502 | `upstream` | ORS error (5xx, 401/403, other 4xx), malformed body, network error or timeout |
| 503 | `upstream_busy` | ORS answered 429; `Retry-After` is ORS's value, or 30 seconds if it gave none |

Examples (`X-Device-Id: 5d7c1f0e-8a52-4c3b-9a67-0b2e6f1d4a10` on each):

```http
GET /api/nmd/eta?from=40.7128,-74.0060&to=40.6782,-73.9442&mode=driving

200 OK
Cache-Control: private, max-age=120
{ "minutes": 13, "distance_m": 8124, "traffic": false, "source": "ors" }
```

```http
GET /api/nmd/eta?from=40.71281,-74.00601&to=40.71284,-74.00604&mode=walking

200 OK
Cache-Control: private, max-age=120
{ "minutes": 0, "distance_m": 0, "traffic": false, "source": "ors" }
```

```http
GET /api/nmd/eta?from=40.7128,-74.0060&to=40.6782&mode=driving

400 Bad Request
Cache-Control: no-store
{ "error": "to must be <lat>,<lng> with lat in [-90,90] and lng in [-180,180].", "code": "bad_request" }
```

```http
GET /api/nmd/eta?from=40.7128,-74.0060&to=40.6782,-73.9442&mode=driving      (no X-Device-Id)

401 Unauthorized
Cache-Control: no-store
{ "error": "Missing or invalid X-Device-Id header.", "code": "unauthorized" }
```

```http
GET /api/nmd/eta?from=40.7128,-74.0060&to=40.6500,-74.0500&mode=driving       (ORS: destination in the harbor, no routable point)

404 Not Found
Cache-Control: no-store
{ "error": "No route found between those points.", "code": "no_route" }
```

```http
GET /api/nmd/eta?from=40.7128,-74.0060&to=40.6782,-73.9442&mode=transit

422 Unprocessable Entity
Cache-Control: no-store
{ "error": "Transit isn't supported. Use driving, walking or cycling.", "code": "unsupported_mode" }
```

```http
GET /api/nmd/eta?from=40.7128,-74.0060&to=34.0522,-118.2437&mode=driving

422 Unprocessable Entity
Cache-Control: no-store
{ "error": "Those points are more than 500 km apart.", "code": "too_far" }
```

```http
429 Too Many Requests
Cache-Control: no-store
Retry-After: 120
{ "error": "Too many requests. Try again shortly.", "code": "rate_limited" }
```

```http
502 Bad Gateway
Cache-Control: no-store
{ "error": "The routing service is unavailable.", "code": "upstream" }
```

```http
503 Service Unavailable
Cache-Control: no-store
Retry-After: 30
{ "error": "The routing service is busy. Try again shortly.", "code": "upstream_busy" }
```

```http
500 Internal Server Error
Cache-Control: no-store
{ "error": "Something went wrong.", "code": "server" }
```

### Rate limiting and Upstash

Limits are counted with `@upstash/ratelimit` (sliding window) in Upstash Redis, so they are shared across serverless instances. If `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` is missing (local dev, tests, a preview without them), or Upstash errors at runtime, the same limits are enforced in memory per server instance instead. That keeps the endpoint working but means the limit is per instance, not global, and resets on cold start. Requests are never rejected just because the store is unavailable. The repo has no other rate-limit store to reuse. Tests inject a limiter or mock fetch, so none need Redis.

The client IP is the first entry of `X-Forwarded-For` (set by Vercel), falling back to `X-Real-IP`. If neither is present, only the per-device limit applies.

## Environment variables (Vercel)

| Variable | Status | Used for |
| --- | --- | --- |
| `DATABASE_URL` | existing, required | Postgres for the group routes |
| `ORS_API_KEY` | required for `/eta` | openrouteservice key. Nothing in the repo read it before `/eta`, so confirm it is set for Production and Preview in Vercel; without it `/eta` answers `500 server` (except same-point, bad-input and too-far requests, which never reach ORS) |
| `UPSTASH_REDIS_REST_URL` | new for this project, recommended | Shared `/eta` rate limits. Optional: falls back to per-instance in-memory counters |
| `UPSTASH_REDIS_REST_TOKEN` | new for this project, recommended | Same. Use the REST token from the Upstash console, with exactly these variable names |
| `GOOGLE_GEOCODING_KEY`, `GOOGLE_CLIENT_IDS`, `MICROSOFT_CLIENT_IDS` | existing, optional | Unchanged |

(The Secure Upload Portal documentation also mentions the two Upstash variables, but that is a separate app with its own deployment; the code in this repo did not use them before `/eta`.)
