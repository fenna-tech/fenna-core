import { createHash, randomBytes, randomUUID } from "node:crypto";
import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";

export const newId = () => randomUUID();
export const newToken = () => randomBytes(32).toString("base64url");
export const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

// No 0/O/1/I so codes read cleanly aloud.
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function newJoinCode(): string {
  const bytes = randomBytes(6);
  return Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
}
export const normalizeCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, "");

export type ErrorCode =
  | "bad_request" | "unauthorized" | "forbidden" | "not_found" | "conflict" | "gone" | "server"
  | "invalid_code" | "join_blocked" | "rate_limited";

/** Throws a `{ error, code }` response. `headers` carries extras such as Retry-After. */
export function fail(status: ContentfulStatusCode, code: ErrorCode, message: string, headers?: Record<string, string>): never {
  throw new HTTPException(status, { res: Response.json({ error: message, code }, { status, headers }) });
}

export const iso = (d: unknown) => (d instanceof Date ? d.toISOString() : d == null ? null : new Date(String(d)).toISOString());

/** Cursor = base64url of the last change_seq seen. Opaque to clients. */
export const encodeCursor = (seq: bigint) => Buffer.from(seq.toString()).toString("base64url");
export function decodeCursor(c: string | null | undefined): bigint {
  if (!c) return 0n;
  const raw = Buffer.from(c, "base64url").toString();
  if (!/^\d+$/.test(raw)) fail(410, "gone", "Sync cursor is invalid; resync from scratch.");
  return BigInt(raw);
}
