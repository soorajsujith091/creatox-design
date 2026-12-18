import { NextResponse } from "next/server";
import { configured, laravel, sameOrigin } from "@/lib/cms/server";
import fs from "fs";
import path from "path";

function missingEnquiryPhone(body: Record<string, unknown>) {
  const career = typeof body.service === "string" && /^Career(?: Application)?:/i.test(body.service);
  return !career && (typeof body.phone !== "string" || !body.phone.trim());
}

export async function POST(request: Request) {
  const hasBackend = configured();
  if (process.env.NODE_ENV === "production" || hasBackend) {
    if (!sameOrigin(request)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }
    if (!hasBackend) {
      return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please email hello@creatoxdesigns.com." }, { status: 503 });
    }
    if (Number(request.headers.get("content-length")) > 20000) {
      return NextResponse.json({ error: "Message is too long." }, { status: 413 });
    }
    try {
      const body = await request.json();
      if (missingEnquiryPhone(body)) {
        return NextResponse.json({ error: "Please enter your phone number." }, { status: 400 });
      }
      const response = await laravel("/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      return NextResponse.json(await response.json(), { status: response.status });
    } catch {
      return NextResponse.json({ error: "Unable to send your enquiry. Please try again shortly." }, { status: 503 });
    }
  }

  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }
    if (missingEnquiryPhone(body)) {
      return NextResponse.json({ error: "Please enter your phone number." }, { status: 400 });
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
