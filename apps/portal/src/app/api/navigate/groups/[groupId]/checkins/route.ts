import { NextResponse } from "next/server";
import {
  addCheckIn,
  authenticate,
  listCheckIns,
} from "@/lib/navigate/store";

export const runtime = "nodejs";

function credentials(request: Request, groupId: string) {
  const deviceId = request.headers.get("x-device-id")?.trim();
  const auth = request.headers.get("authorization") ?? "";
  const memberToken = auth.startsWith("Bearer ")
    ? auth.slice("Bearer ".length).trim()
    : "";
  if (!deviceId || !memberToken) return null;
  return { groupId, deviceId, memberToken };
}

export async function GET(
  request: Request,
  context: { params: Promise<{ groupId: string }> },
) {
  try {
    const { groupId } = await context.params;
    const creds = credentials(request, groupId);
    if (!creds) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const session = await authenticate(creds);
    if (!session) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ checkins: await listCheckIns(groupId) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ groupId: string }> },
) {
  try {
    const { groupId } = await context.params;
    const creds = credentials(request, groupId);
    if (!creds) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const session = await authenticate(creds);
    if (!session) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const body = (await request.json()) as {
      status?: string;
      label?: string;
      relatedEventId?: string | null;
    };
    if (body.status !== "on_my_way" && body.status !== "arrived") {
      return NextResponse.json({ error: "invalid_status" }, { status: 400 });
    }
    const checkin = await addCheckIn({
      groupId,
      deviceId: creds.deviceId,
      status: body.status,
      label: body.label,
      relatedEventId: body.relatedEventId,
    });
    return NextResponse.json({ checkin }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
