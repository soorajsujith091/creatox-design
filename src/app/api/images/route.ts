import { NextResponse } from "next/server";
import { readImageOverrides } from "@/lib/cms/image-overrides";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await readImageOverrides(), { headers: { "Cache-Control": "no-store" } });
}
