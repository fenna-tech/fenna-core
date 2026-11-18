import { createEtaHandler, methodNotAllowed } from "@/api/nmd/eta";
import { createDefaultEtaLimiter } from "@/api/nmd/ratelimit-upstash";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// One handler per server instance so the in-memory result cache and rate-limit fallback persist across requests.
const handler = createEtaHandler({ limiter: createDefaultEtaLimiter() });

export async function GET(request: Request) {
  return handler(request);
}

// Anything but GET gets the same {error, code} shape instead of Next's empty 405.
export async function POST() { return methodNotAllowed(); }
export async function PUT() { return methodNotAllowed(); }
export async function PATCH() { return methodNotAllowed(); }
export async function DELETE() { return methodNotAllowed(); }
