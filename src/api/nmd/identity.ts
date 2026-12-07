import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import { z } from "zod";
import { fail } from "./util";

/** Who a membership belongs to: a verified account, or a device name the person typed. */
export interface Identity {
  deviceName: string | null;
  provider: "google" | "microsoft" | null;
  subject: string | null;
  email: string | null;
}

export interface VerifiedAccount { subject: string; email: string | null }
export type TokenVerifier = (provider: "google" | "microsoft", idToken: string) => Promise<VerifiedAccount>;

export const identityFields = {
  deviceName: z.string().trim().min(1).max(60).optional(),
  idToken: z.string().min(20).max(8000).optional(),
  provider: z.enum(["google", "microsoft"]).optional(),
};

/** Resolves create/join/update input into an Identity. A verified account wins over a device name. */
export async function resolveIdentity(
  input: { deviceName?: string; idToken?: string; provider?: "google" | "microsoft" },
  verify: TokenVerifier,
): Promise<Identity> {
  if (input.idToken) {
    if (!input.provider) fail(400, "bad_request", "provider is required with idToken.");
    const account = await verify(input.provider, input.idToken);
    return { deviceName: input.deviceName ?? null, provider: input.provider, subject: account.subject, email: account.email };
  }
  if (!input.deviceName) fail(400, "bad_request", "Connect an account or enter a device name to join a group.");
  return { deviceName: input.deviceName, provider: null, subject: null, email: null };
}

// Client ids aren't secret; env vars override them (comma-separated for several apps).
const googleAudiences = () =>
  (process.env.GOOGLE_CLIENT_IDS ?? "79315160334-5ep1k32l1c0pogei94ik1vh72mj7obcu.apps.googleusercontent.com,79315160334-r2utlbu73bbtlo9pcsr3kb93plumkfjo.apps.googleusercontent.com").split(",").map((s) => s.trim());
const microsoftAudiences = () =>
  (process.env.MICROSOFT_CLIENT_IDS ?? "6c73dc65-375a-455a-9236-3bfd72391a66").split(",").map((s) => s.trim());

const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const microsoftKeys = createRemoteJWKSet(new URL("https://login.microsoftonline.com/common/discovery/v2.0/keys"));

/** Checks a Google or Microsoft ID token's signature, audience, issuer and expiry. */
export const verifyIdToken: TokenVerifier = async (provider, idToken) => {
  let payload: JWTPayload;
  try {
    if (provider === "google") {
      ({ payload } = await jwtVerify(idToken, googleKeys, {
        issuer: ["https://accounts.google.com", "accounts.google.com"],
        audience: googleAudiences(),
      }));
      const email = payload.email_verified === true && typeof payload.email === "string" ? payload.email : null;
      return { subject: String(payload.sub), email };
    }
    ({ payload } = await jwtVerify(idToken, microsoftKeys, { audience: microsoftAudiences() }));
    // Multi-tenant apps get tenant-specific issuers; require the tenant in the issuer to match the token's tid.
    const tid = String(payload.tid ?? "");
    if (!/^[0-9a-f-]{36}$/.test(tid) || payload.iss !== `https://login.microsoftonline.com/${tid}/v2.0`) throw new Error("issuer");
    const email = (payload.preferred_username ?? payload.email ?? null) as string | null;
    return { subject: `${tid}:${String(payload.oid ?? payload.sub)}`, email };
  } catch {
    fail(401, "unauthorized", "Couldn't verify your account. Sign in again and retry.");
  }
};
