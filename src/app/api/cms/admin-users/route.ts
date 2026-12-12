import { NextResponse } from "next/server";
import { configured, laravel, sameOrigin } from "@/lib/cms/server";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!configured()) return NextResponse.json({ error: "The CMS backend is unavailable." }, { status: 503 });
  try {
    const response = await laravel("/admin/users", {}, true);
    return NextResponse.json(await response.json(), { status: response.status, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to load admin accounts." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (!configured()) return NextResponse.json({ error: "The CMS backend is unavailable." }, { status: 503 });
  try {
    const response = await laravel("/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.text(),
    }, true);
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ error: "Unable to create the admin account." }, { status: 503 });
  }
}
