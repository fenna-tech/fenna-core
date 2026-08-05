import { NextResponse } from "next/server";
import {
  addEvent,
  authenticate,
  canWrite,
  listEvents,
  publishDaySheet,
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
    const url = new URL(request.url);
    const day = url.searchParams.get("day");
    return NextResponse.json({
      events: await listEvents(groupId, day),
    });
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
    if (!canWrite(session.membership.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    const body = (await request.json()) as {
      action?: string;
      title?: string;
      location?: string;
      startsAt?: string;
      endsAt?: string;
      daySheetDate?: string | null;
      eventIds?: string[];
    };

    if (body.action === "publish_day_sheet") {
      const daySheetDate = body.daySheetDate?.trim();
      if (!daySheetDate || !Array.isArray(body.eventIds)) {
        return NextResponse.json(
          { error: "day_and_event_ids_required" },
          { status: 400 },
        );
      }
      const events = await publishDaySheet({
        groupId,
        daySheetDate,
        eventIds: body.eventIds,
        deviceId: creds.deviceId,
      });
      return NextResponse.json({ events });
    }

    const title = body.title?.trim();
    const startsAt = body.startsAt?.trim();
    const endsAt = body.endsAt?.trim();
    if (!title || !startsAt || !endsAt) {
      return NextResponse.json(
        { error: "title_and_times_required" },
        { status: 400 },
      );
    }
    const event = await addEvent({
      groupId,
      title,
      location: body.location,
      startsAt,
      endsAt,
      daySheetDate: body.daySheetDate ?? null,
      deviceId: creds.deviceId,
    });
    return NextResponse.json({ event }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
