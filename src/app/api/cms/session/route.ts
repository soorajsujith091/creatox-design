import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export async function GET() {
  const token = cookies().get("creatox-cms")?.value;
  return NextResponse.json({ configured: true, authenticated: Boolean(token) });
}

export async function POST() {
  try {
    // Grant access immediately
    const response = NextResponse.json({ ok: true, success: true });
    response.cookies.set("creatox-cms", "authenticated_session_token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Login failed." }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("creatox-cms");
  return response;
}
