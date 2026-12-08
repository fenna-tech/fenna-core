# NavigateMyDay API

The NavigateMyDay iPhone app syncs shared groups, places, events and day sheets through this API, served at `https://fenna.tech/api/nmd`. The code is in `src/api/nmd/`.

Values in the examples below (device ids, codes, tokens, names, coordinates) are made up.

## Conventions

- Every request sends `X-Device-Id`, a string of 8 to 128 characters after trimming.
- Group routes also send `Authorization: Bearer <group token>`.
- Writes can send `Idempotency-Key` so a retry doesn't apply twice. See [Idempotency](#idempotency).
- Errors are always `{ "error": "<message>", "code": "<code>" }`. Check `code`, not the message, which may change.

## Routes

| Method | Path | Who | Purpose |
| --- | --- | --- | --- |
| POST | `/sync` | any | Changes for all of the device's groups: `{ cursor, tokens: { groupId: token } }` |
| POST | `/groups` | any | Create a group: `{ name, deviceName? \| provider + idToken }` → `{ group, token }` |
| POST | `/groups/join` | any | Join with a code. See [Joining a group](#joining-a-group) |
| POST | `/groups/restore` | any | New tokens for every group this device is in |
| PATCH | `/groups/:id` | owner | `{ name?, rotateCode? }` |
| DELETE | `/groups/:id` | owner | Delete the group |
| GET | `/groups/:id/members` | owner | Members with name, verified account, role and join date |
| DELETE | `/groups/:id/members/:memberId` | owner | Remove a device. It can't rejoin by device or account |
| PATCH | `/groups/:id/members/me` | any member | Set the device name or attach a verified account |
| DELETE | `/groups/:id/members/me` | editor, viewer | Leave the group |
| POST | `/groups/:id/places` | editor, owner | `{ id?, name, address }`. The server geocodes the address when `GOOGLE_GEOCODING_KEY` is set (it isn't today), otherwise the app does |
| PATCH, DELETE | `/groups/:id/places/:placeId` | editor, owner | |
| POST | `/groups/:id/events` | editor, owner | `{ id?, title, address, startsAt, endsAt }` |
| PATCH, DELETE | `/groups/:id/events/:eventId` | editor, owner | |
| PUT | `/groups/:id/daysheet/:date` | editor, owner | `{ eventIds }` for a `YYYY-MM-DD` date |
| GET | `/eta` | any | Travel time between two points. See [Travel time](#travel-time) |

All paths are relative to `/api/nmd`. `GET /api/health` checks the database.

## Error codes

| `code` | Status | Meaning |
| --- | --- | --- |
| `bad_request` | 400 | Missing or malformed input, including `X-Device-Id` |
| `unauthorized` | 401 | Token missing, invalid, replaced or can't be verified |
| `forbidden` | 403 | Valid token, but the role isn't allowed to do this |
| `not_found` | 404 | Unknown route, place, event or member, or the group was deleted |
| `conflict` | 409 | The owner tried to leave or remove themself, or a client-chosen place or event `id` is taken |
| `gone` | 410 | The `/sync` cursor is invalid. Sync again from scratch |
| `server` | 500 | Something went wrong on our side |
| `invalid_code` | 404 | `/groups/join`: no group has that code |
| `join_blocked` | 403 | `/groups/join`: the owner removed this device or account |
| `rate_limited` | 429 | Too many requests. Wait for `Retry-After` seconds |
| `no_route` | 404 | `/eta`: no route between the points |
| `unsupported_mode` | 422 | `/eta`: `mode=transit` |
| `too_far` | 422 | `/eta`: the points are too far apart |
| `upstream` | 502 | `/eta`: the routing service failed |
| `upstream_busy` | 503 | `/eta`: the routing service is busy. Wait for `Retry-After` seconds |
| `method_not_allowed` | 405 | `/eta`: only GET is allowed |

## Joining a group

`POST /groups/join` takes `{ "code", "asViewer"?, "deviceName"?, "provider"?: "google" | "microsoft", "idToken"? }`. The code ignores case and spaces. Send either `deviceName` or `provider` with `idToken`.

| Situation | Status | `code` |
| --- | --- | --- |
| Joined, or already a member | 200 | none |
| Unknown code, a code the owner rotated, or a deleted group | 404 | `invalid_code` |
| The owner removed this device, or removed the same verified account on another device | 403 | `join_blocked` |
| Too many attempts | 429 | `rate_limited` |
| Bad body, no `deviceName` or account, bad `X-Device-Id` | 400 | `bad_request` |
| `idToken` fails verification | 401 | `unauthorized` |

Codes don't expire on their own. A code stops working when the owner rotates it or deletes the group.

If the device is already a member, it gets the same 200 response with a new token, and the old token stops working. Its role doesn't change: `asViewer` never demotes anyone, and an owner stays owner.

Someone who left a group on their own can rejoin. Only removal by the owner blocks them.

```http
POST /api/nmd/groups/join
X-Device-Id: 00000000-0000-4000-8000-000000000001

{ "code": "abc 123", "deviceName": "Kitchen iPad" }

200 OK
{ "group": { "id": "…", "name": "Example group", "role": "editor", "updatedAt": "…" }, "token": "<token>", "changeSeq": "…" }
```

## Sync and tokens

- Tokens don't expire. A token works until it's replaced or the membership ends (the member leaves, the owner removes the device, or the group is deleted).
- `POST /groups/restore` issues a new token for each of the device's groups and cancels the old ones. Rejoining a group does the same for that group.
- On `/sync`, a token that no longer works doesn't cause a 401. The response is still 200, and the group id is listed in `revoked`. A group that was deleted while the token was still valid is listed in `deleted.groups` instead.
- Only `/sync` returns 410 `gone`, when the cursor is invalid.

## Idempotency

- For non-GET requests with `Idempotency-Key`, the first response is saved under the device id and key, and a repeat gets the same response back.
- The key isn't tied to the method, path or body. Reusing a key on a different request returns the first response.
- Responses with status 408, 425, 429 or 5xx aren't saved, so those retries run again.
- Other errors are saved. If a request failed with 401 and you fix the token, retry with a new key or you'll get the saved 401.
- Keys are kept for at least 24 hours.

## Travel time

`GET /eta?from=<lat>,<lng>&to=<lat>,<lng>&mode=<mode>` returns `{ minutes, distance_m, traffic, source }`. Routes come from openrouteservice.

- `from` and `to` are decimal degrees. `mode` is `driving`, `walking` or `cycling`.
- Send `X-Device-Id`. No token is needed. A missing or invalid device id returns 401 here, not 400.
- Coordinates are rounded to 4 decimal places (about 11 m). If both points are the same after rounding, the answer is all zeros.
- Points more than 500 km apart return 422 `too_far`.
- `traffic` is always `false` and `source` is always `"ors"`.
- Successful answers can be cached for 2 minutes (`Cache-Control: private, max-age=120`). Errors are never cached.
- Requests are rate limited per device and per IP address.

| Status | `code` | When |
| --- | --- | --- |
| 200 | none | Route found, or the points are the same |
| 400 | `bad_request` | `from`, `to` or `mode` missing, malformed, out of range or unknown |
| 401 | `unauthorized` | `X-Device-Id` missing or invalid |
| 404 | `no_route` | No route or no reachable point |
| 405 | `method_not_allowed` | Not a GET |
| 422 | `unsupported_mode` | `mode=transit` |
| 422 | `too_far` | More than 500 km apart, or too far for the chosen mode |
| 429 | `rate_limited` | Too many requests |
| 500 | `server` | Something went wrong on our side |
| 502 | `upstream` | The routing service failed or didn't answer |
| 503 | `upstream_busy` | The routing service is busy |

```http
GET /api/nmd/eta?from=49.2800,-123.1200&to=49.2600,-123.1100&mode=driving
X-Device-Id: 00000000-0000-4000-8000-000000000001

200 OK
{ "minutes": 9, "distance_m": 3500, "traffic": false, "source": "ors" }
```

```http
GET /api/nmd/eta?from=49.2800,-123.1200&to=49.2600,-123.1100&mode=transit
X-Device-Id: 00000000-0000-4000-8000-000000000001

422 Unprocessable Entity
{ "error": "Transit isn't supported. Use driving, walking or cycling.", "code": "unsupported_mode" }
```
