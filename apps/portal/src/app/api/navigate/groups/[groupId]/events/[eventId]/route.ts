import { NextResponse } from "next/server";
import {
  authenticate,
  canWrite,
  deleteEvent,
  updateEvent,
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
  context: { params: Promise<{ groupId: string; eventId: string }> },
) {
  try {
    const { groupId, eventId } = await context.params;
    const creds = credentials(request, groupId);
    if (!creds) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const session = await authenticate(creds);
    if (!session) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      title?: string;
      location?: string;
      startsAt?: string;
      endsAt?: string;
      daySheetDate?: string | null;
      completed?: boolean;
    };

    // Viewers may mark completed/navigated; editors change content.
    const isCompletionOnly =
      body.completed !== undefined &&
      body.title === undefined &&
      body.location === undefined &&
      body.startsAt === undefined &&
      body.endsAt === undefined &&
      body.daySheetDate === undefined;

    if (!isCompletionOnly && !canWrite(session.membership.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    const event = await updateEvent({
      groupId,
      eventId,
      title: body.title,
      location: body.location,
      startsAt: body.startsAt,
      endsAt: body.endsAt,
      daySheetDate: body.daySheetDate,
      completed: body.completed,
      deviceId: creds.deviceId,
    });
    if (!event) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json({ event });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ groupId: string; eventId: string }> },
) {
  try {
    const { groupId, eventId } = await context.params;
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
    const ok = await deleteEvent({
      groupId,
      eventId,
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
