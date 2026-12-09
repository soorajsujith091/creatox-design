import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

function isAuth() {
  const token = cookies().get("creatox-cms")?.value;
  return Boolean(token);
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const rawPath = query.get("path") || "/";
  const cleanPath = rawPath === "/" ? "/" : `/${rawPath.replace(/^\/|\/$/g, "")}/`;
  const preview = query.get("preview") === "1";

  try {
    const filePath = path.join(process.cwd(), "src/data/website/page-content.json");
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ content: {} });
    }

    const store = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const pageData = store[cleanPath];
    if (!pageData) {
      return NextResponse.json({ content: {} });
    }

    // In preview mode, allow reading drafts if logged in or viewing in CMS preview
    const content = process.env.NODE_ENV !== "production" && preview && isAuth()
      ? (pageData.draft || pageData.published || {})
      : (pageData.published || {});

    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ content: {} });
  }
}
