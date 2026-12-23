import { NextResponse } from "next/server";
import { configured, isAdmin, laravel } from "@/lib/cms/server";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(params.id)) {
    return NextResponse.json({ error: "CV not found." }, { status: 404 });
  }
  const headers = {
    "Content-Type": "application/pdf",
    "Content-Disposition": 'attachment; filename="CV.pdf"',
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  try {
    if (process.env.NODE_ENV !== "production") {
      const file = path.join(process.cwd(), "backend/storage/app/private/career-cvs", params.id + ".pdf");
      if (fs.existsSync(file)) return new Response(fs.readFileSync(file), { headers });
    }
    if (configured()) {
      const response = await laravel("/admin/leads/" + params.id + "/cv", {}, true);
      if (response.ok) return new Response(response.body, { headers });
      if (response.status !== 404) return NextResponse.json({ error: "Unable to download CV." }, { status: response.status });
    }
    return NextResponse.json({ error: "CV not found." }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Unable to download CV." }, { status: 503 });
  }
}
