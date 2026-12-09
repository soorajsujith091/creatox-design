import { NextResponse } from "next/server";
import { configured, laravel } from "@/lib/cms/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  if (configured()) {
    try {
      const response = await laravel("/images");
      return NextResponse.json(await response.json(), { status: response.status });
    } catch {}
  }

  try {
    const p = path.join(process.cwd(), "src/data/website/images.json");
    if (fs.existsSync(p)) {
      return NextResponse.json(JSON.parse(fs.readFileSync(p, "utf8")));
    }
  } catch {}

  return NextResponse.json({});
}
