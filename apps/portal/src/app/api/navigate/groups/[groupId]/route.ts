import { NextResponse } from "next/server";
import {
  authenticate,
  deleteGroup,
  leaveGroup,
  listEvents,
  listPlaces,
  rotateJoinCode,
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
    const places = await listPlaces(groupId);
    const events = await listEvents(groupId);
    return NextResponse.json({
      group: {
        id: session.group.id,
        name: session.group.name,
        joinCode:
          session.membership.role === "owner" ? session.group.joinCode : null,
        createdAt: session.group.createdAt,
      },
      role: session.membership.role,
      places,
      events,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function DELETE(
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
    // Owners destroy the group for everyone; other roles only leave.
    if (session.membership.role === "owner") {
      await deleteGroup(groupId);
    } else {
      await leaveGroup({ groupId, deviceId: creds.deviceId });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function PATCH(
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
    const body = (await request.json()) as { action?: string };
    if (body.action !== "rotate_code") {
      return NextResponse.json({ error: "unsupported_action" }, { status: 400 });
    }
    if (session.membership.role !== "owner") {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const group = await rotateJoinCode(groupId);
    return NextResponse.json({ group });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
