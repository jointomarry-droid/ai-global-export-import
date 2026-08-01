import { NextRequest } from "next/server";
import { json } from "@/lib/api";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const email = body?.email;
  if (!email || !String(email).includes("@")) {
    return json({ ok: false, error: "Invalid email" }, 400);
  }
  return json({ ok: true });
}
