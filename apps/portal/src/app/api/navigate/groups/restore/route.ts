import { NextResponse } from "next/server";
import { restoreMemberships } from "@/lib/navigate/store";

export const runtime = "nodejs";

/**
 * POST /api/navigate/groups/restore
 * Body: { deviceId: string }
 *
 * Rehydrates every membership for this device and returns fresh member tokens.
 * Auth is the device UUID itself (same trust model as create/join).
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { deviceId?: string };
    const deviceId = body.deviceId?.trim();
    const headerDeviceId = request.headers.get("x-device-id")?.trim();

    if (!deviceId) {
      return NextResponse.json(
        { error: "deviceId_required" },
        { status: 400 },
      );
    }
    if (headerDeviceId && headerDeviceId !== deviceId) {
      return NextResponse.json(
        { error: "deviceId_mismatch" },
        { status: 400 },
      );
    }

    const result = await restoreMemberships(deviceId);
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
