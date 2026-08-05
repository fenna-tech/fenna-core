import { NextResponse } from "next/server";
import {
  addPlace,
  authenticate,
  canWrite,
  listPlaces,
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
    return NextResponse.json({ places: await listPlaces(groupId) });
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
      name?: string;
      address?: string;
    };
    const name = body.name?.trim();
    const address = body.address?.trim();
    if (!name || !address) {
      return NextResponse.json(
        { error: "name_and_address_required" },
        { status: 400 },
      );
    }
    const place = await addPlace({
      groupId,
      name,
      address,
      deviceId: creds.deviceId,
    });
    return NextResponse.json({ place }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
