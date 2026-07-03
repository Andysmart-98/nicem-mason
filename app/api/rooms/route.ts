import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type { Room, RoomsData } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ROOMS_FILE = path.join(process.cwd(), "data", "rooms.json");

/**
 * Admin password. Set the ADMIN_PASSWORD environment variable in production;
 * the fallback below is used for local development.
 */
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "nicemason-admin";

export async function GET() {
  const file = await fs.readFile(ROOMS_FILE, "utf-8");
  return NextResponse.json(JSON.parse(file));
}

export async function PUT(request: Request) {
  let body: { password?: string; rooms?: Room[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (body.password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }

  if (!Array.isArray(body.rooms) || body.rooms.length === 0) {
    return NextResponse.json({ error: "rooms must be a non-empty array" }, { status: 400 });
  }

  for (const room of body.rooms) {
    const valid =
      typeof room.id === "string" &&
      room.id.trim() !== "" &&
      typeof room.name === "string" &&
      room.name.trim() !== "" &&
      typeof room.price === "number" &&
      Number.isFinite(room.price) &&
      room.price >= 0 &&
      typeof room.description === "string" &&
      typeof room.image === "string" &&
      Array.isArray(room.features) &&
      room.features.every((f) => typeof f === "string");
    if (!valid) {
      return NextResponse.json(
        { error: `Room "${room?.name ?? room?.id ?? "?"}" has missing or invalid fields` },
        { status: 400 }
      );
    }
  }

  const data: RoomsData = { rooms: body.rooms };
  await fs.writeFile(ROOMS_FILE, JSON.stringify(data, null, 2) + "\n", "utf-8");
  return NextResponse.json({ ok: true });
}
