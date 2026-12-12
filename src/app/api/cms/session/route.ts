import { NextResponse } from "next/server";
import { configured, isAdmin, laravel, sameOrigin } from "@/lib/cms/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ configured: configured(), authenticated: await isAdmin() });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (!configured()) return NextResponse.json({ error: "The CMS backend is unavailable." }, { status: 503 });
  try {
    const result = await laravel("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.text(),
    });
    const { token, error, message } = await result.json();
    if (!result.ok || typeof token !== "string") {
      return NextResponse.json({ error: error || message || "Sign-in failed." }, { status: result.ok ? 502 : result.status });
    }
    const response = NextResponse.json({ ok: true });
    response.cookies.set("creatox-cms", token, {
      httpOnly: true,
      secure: new URL(request.url).protocol === "https:",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "The CMS backend is unavailable." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  try {
    if (configured()) await laravel("/logout", { method: "POST" }, true);
  } catch {
    return NextResponse.json({ error: "Unable to sign out. Try again." }, { status: 503 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("creatox-cms");
  return response;
}
