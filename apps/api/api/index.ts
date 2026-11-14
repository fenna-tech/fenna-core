// Vercel entry: every path is rewritten here (see vercel.json).
// The Node.js runtime calls named per-method exports with a Web Request, which Hono handles.
import { handle } from "hono/vercel";
import { createApp } from "../src/app.js";

const handler = handle(createApp());

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
