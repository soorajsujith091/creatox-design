import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    const p = path.join(process.cwd(), "src/data/website/leads.json");
    let leads: Record<string, unknown>[] = [];
    try {
      leads = JSON.parse(fs.readFileSync(p, "utf8"));
    } catch {
      leads = [];
    }

    const newLead = {
      id: String(Date.now()),
      name: String(body.name || ""),
      email: String(body.email || ""),
      phone: String(body.phone || ""),
      service: String(body.service || "General enquiry"),
      message: String(body.message || ""),
      status: "new",
      created_at: new Date().toISOString()
    };

    leads.unshift(newLead);
    fs.writeFileSync(p, JSON.stringify(leads, null, 2), "utf8");

    return NextResponse.json({ ok: true, lead: newLead });
  } catch {
    return NextResponse.json({ error: "Unable to send your enquiry. Please try again shortly." }, { status: 500 });
  }
}
