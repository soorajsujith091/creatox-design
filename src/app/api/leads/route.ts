import { NextResponse } from "next/server";
import { configured, laravel, sameOrigin } from "@/lib/cms/server";
import fs from "fs";
import path from "path";
import { randomUUID } from "node:crypto";

const MAX_CV_BYTES = 2 * 1024 * 1024;

function isCareer(body: Record<string, unknown>) {
  return typeof body.service === "string" && /^Career(?: Application)?:/i.test(body.service);
}

export async function POST(request: Request) {
  const hasBackend = configured();
  if ((process.env.NODE_ENV === "production" || hasBackend) && !sameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  if (process.env.NODE_ENV === "production" && !hasBackend) {
    return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please email hello@creatoxdesigns.com." }, { status: 503 });
  }

  const multipart = request.headers.get("content-type")?.includes("multipart/form-data") ?? false;
  if (Number(request.headers.get("content-length")) > (multipart ? MAX_CV_BYTES + 32768 : 20000)) {
    return NextResponse.json({ error: "Your application is too large. CVs must be PDF files up to 2 MB." }, { status: 413 });
  }

  let savedCv: string | undefined;
  try {
    let body: Record<string, unknown>;
    let cv: File | undefined;
    if (multipart) {
      const form = await request.formData();
      const fields = ["name", "email", "phone", "service", "message", "website"];
      body = Object.fromEntries(fields.map(field => [field, form.get(field) ?? ""]));
      const file = form.get("cv");
      if (file instanceof File && file.size > 0) cv = file;
    } else {
      body = await request.json();
    }

    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }
    if (!isCareer(body) && (typeof body.phone !== "string" || !body.phone.trim())) {
      return NextResponse.json({ error: "Please enter your phone number." }, { status: 400 });
    }
    if (cv) {
      const header = Buffer.from(await cv.slice(0, 5).arrayBuffer()).toString("ascii");
      if (!isCareer(body) || cv.size > MAX_CV_BYTES || !cv.name.toLowerCase().endsWith(".pdf") || header !== "%PDF-") {
        return NextResponse.json({ error: "Please upload a valid PDF CV up to 2 MB." }, { status: 400 });
      }
    }

    if (hasBackend) {
      let init: RequestInit = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
      if (cv) {
        const form = new FormData();
        Object.entries(body).forEach(([key, value]) => form.set(key, String(value ?? "")));
        form.set("cv", cv);
        init = { method: "POST", body: form };
      }
      const response = await laravel("/leads", init);
      return NextResponse.json(await response.json(), { status: response.status });
    }

    const cvBytes = cv ? Buffer.from(await cv.arrayBuffer()) : undefined;
    const p = path.join(process.cwd(), "src/data/website/leads.json");
    let leads: Record<string, unknown>[] = [];
    try { leads = JSON.parse(fs.readFileSync(p, "utf8")); } catch { }
    const id = randomUUID();
    if (cvBytes) {
      const dir = path.join(process.cwd(), "backend/storage/app/private/career-cvs");
      fs.mkdirSync(dir, { recursive: true });
      savedCv = path.join(dir, id + ".pdf");
      fs.writeFileSync(savedCv, cvBytes, { flag: "wx" });
    }
    const newLead = {
      id, name: String(body.name || ""), email: String(body.email || ""),
      phone: String(body.phone || ""), service: String(body.service || "General enquiry"),
      message: String(body.message || ""), status: "new",
      created_at: new Date().toISOString(), has_cv: Boolean(cv),
    };
    leads.unshift(newLead);
    fs.writeFileSync(p, JSON.stringify(leads, null, 2), "utf8");
    return NextResponse.json({ ok: true, lead: newLead });
  } catch {
    if (savedCv) { try { fs.unlinkSync(savedCv); } catch { } }
    return NextResponse.json({ error: "Unable to send your enquiry. Please try again shortly." }, { status: hasBackend ? 503 : 500 });
  }
}
