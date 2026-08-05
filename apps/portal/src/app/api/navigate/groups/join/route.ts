import { NextResponse } from "next/server";
import { joinGroup, type MemberRole } from "@/lib/navigate/store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      code?: string;
      deviceId?: string;
      role?: Exclude<MemberRole, "owner">;
    };
    const code = body.code?.trim();
    const deviceId = body.deviceId?.trim();
    const role = body.role === "viewer" ? "viewer" : "editor";
    if (!code || !deviceId) {
      return NextResponse.json(
        { error: "code_and_deviceId_required" },
        { status: 400 },
      );
    }
    const result = await joinGroup({ code, deviceId, role });
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 404 });
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
