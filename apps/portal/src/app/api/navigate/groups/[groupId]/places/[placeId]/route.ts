import { NextResponse } from "next/server";
import {
  authenticate,
  canWrite,
  deletePlace,
  updatePlace,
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

export async function PATCH(
  request: Request,
  context: { params: Promise<{ groupId: string; placeId: string }> },
) {
  try {
    const { groupId, placeId } = await context.params;
    const creds = credentials(request, groupId);
    if (!creds) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const session = await authenticate(creds);
    if (!session) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    if (!canWrite(session.membership.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const body = (await request.json()) as {
      name?: string;
      address?: string;
    };
    const place = await updatePlace({
      groupId,
      placeId,
      name: body.name,
      address: body.address,
      deviceId: creds.deviceId,
    });
    if (!place) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json({ place });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ groupId: string; placeId: string }> },
) {
  try {
    const { groupId, placeId } = await context.params;
    const creds = credentials(request, groupId);
    if (!creds) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const session = await authenticate(creds);
    if (!session) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    if (!canWrite(session.membership.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const ok = await deletePlace({
      groupId,
      placeId,
      deviceId: creds.deviceId,
    });
    if (!ok) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
