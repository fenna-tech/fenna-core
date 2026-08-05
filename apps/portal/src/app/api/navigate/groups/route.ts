import { NextResponse } from "next/server";
import { createGroup } from "@/lib/navigate/store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      deviceId?: string;
    };
    const name = body.name?.trim();
    const deviceId = body.deviceId?.trim();
    if (!name || !deviceId) {
      return NextResponse.json(
        { error: "name_and_deviceId_required" },
        { status: 400 },
      );
    }
    const result = await createGroup({ name, deviceId });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
