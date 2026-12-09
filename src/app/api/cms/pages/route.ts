import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs";
import path from "path";
import { allPaths, articles, companyPages, innerServices, projects } from "@/lib/inner-content";

export const dynamic = "force-dynamic";

const paths = () => Array.from(new Set(["/", ...allPaths().map((p) => `/${p}/`)]));

function isAuth() {
  const token = cookies().get("creatox-cms")?.value;
  return Boolean(token);
}

function getPageContentStore(): Record<string, { draft?: Record<string, unknown>; published?: Record<string, unknown>; version?: number }> {
  const p = path.join(process.cwd(), "src/data/website/page-content.json");
  try {
    if (fs.existsSync(p)) {
      return JSON.parse(fs.readFileSync(p, "utf8"));
    }
  } catch {}
  return {};
}

function savePageContentStore(store: Record<string, unknown>) {
  const p = path.join(process.cwd(), "src/data/website/page-content.json");
  fs.writeFileSync(p, JSON.stringify(store, null, 2), "utf8");
}

export async function GET(request: Request) {
  if (!isAuth()) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const url = new URL(request.url);
  const pathParam = url.searchParams.get("path");

  // If no path requested, return directory of pages
  if (!pathParam) {
    const list = paths().map((value) => {
      const slug = value.replace(/^\/|\/$/g, "");
      const service = innerServices.find((item) => slug === `service/${item.slug}`);
      const project = projects.find((item) => slug === `portfolio/${item.slug}`);
      const article = articles.find((item) => slug === item.slug);
      const title =
        value === "/"
          ? "Home"
          : service?.title ||
            project?.title ||
            article?.title ||
            slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
      const group =
        value === "/" || companyPages[slug]
          ? "Main pages"
          : service
          ? "Services"
          : project
          ? "Projects"
          : "Articles";
      return { path: value, title, group };
    });
    return NextResponse.json(list);
  }

  // Format canonical path
  const cleanPath = pathParam === "/" ? "/" : `/${pathParam.replace(/^\/|\/$/g, "")}/`;
  const store = getPageContentStore();
  const pageData = store[cleanPath] || {};

  return NextResponse.json({
    draft: pageData.draft || pageData.published || {},
    published: pageData.published || {},
    version: pageData.version || 1,
  });
}

export async function POST(request: Request) {
  if (!isAuth()) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const rawPath = body.path || "/";
    const cleanPath = rawPath === "/" ? "/" : `/${rawPath.replace(/^\/|\/$/g, "")}/`;
    const action = body.action || "draft"; // "draft" | "publish" | "restore"
    const content = body.content || {};

    const store = getPageContentStore();
    if (!store[cleanPath]) {
      store[cleanPath] = { version: 1 };
    }

    const nextVersion = (store[cleanPath].version || 1) + 1;
    store[cleanPath].version = nextVersion;

    if (action === "publish") {
      store[cleanPath].published = content;
      store[cleanPath].draft = content;
    } else if (action === "restore") {
      store[cleanPath].draft = store[cleanPath].published || {};
    } else {
      // action === "draft"
      store[cleanPath].draft = content;
    }

    savePageContentStore(store);

    return NextResponse.json({
      ok: true,
      version: nextVersion,
      draft: store[cleanPath].draft,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to save page content." },
      { status: 500 }
    );
  }
}
