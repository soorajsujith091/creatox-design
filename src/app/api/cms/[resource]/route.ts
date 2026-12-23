import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { randomUUID } from "node:crypto";
import { configured, isAdmin, laravel, sameOrigin } from "@/lib/cms/server";
import { imageOverridesFile, readImageOverrides, readLocalImageOverrides } from "@/lib/cms/image-overrides";

export const dynamic = "force-dynamic";
const resources = ["posts", "projects", "testimonials", "logos", "team", "studio", "leads", "media", "images", "pages", "services", "campaigns"];

type TeamItem = { id: number; name: string; order?: number;[key: string]: unknown };
type IdItem = { id: number;[key: string]: unknown };
type SlugItem = { slug: string;[key: string]: unknown };
type LeadItem = { id: string | number;[key: string]: unknown };

function errMsg(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

function safeReadJson<T>(relPath: string, fallback: T): T {
  try {
    const p = path.join(process.cwd(), relPath);
    return JSON.parse(fs.readFileSync(p, "utf8")) as T;
  } catch {
    return fallback;
  }
}

export async function GET(_: Request, { params }: { params: { resource: string } }) {
  if (!resources.includes(params.resource)) return NextResponse.json({}, { status: 404 });
  if (params.resource !== "team" && !(await isAdmin())) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  if (params.resource === "team") {
    const list = safeReadJson<TeamItem[]>("src/data/website/team.json", []);
    const sorted = [...list].sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || (a.id ?? 0) - (b.id ?? 0));
    return NextResponse.json(sorted);
  }

  if (params.resource === "media") {
    const items: { id: string; name: string; url: string; path: string; category: string; mtime: number }[] = [];
    const baseDir = path.join(process.cwd(), "public/images");
    const subfolders = ["uploads", "team", "expertise"];

    for (const folder of subfolders) {
      const dir = path.join(baseDir, folder);
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir)) {
        if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(file)) continue;
        const full = path.join(dir, file);
        try {
          const stat = fs.statSync(full);
          if (!stat.isFile()) continue;
          items.push({
            id: `${folder}/${file}`,
            name: file,
            url: `/images/${folder}/${encodeURIComponent(file)}`,
            path: `/images/${folder}/${file}`,
            category: folder === "uploads" ? "Uploads" : folder === "team" ? "Team" : "Services",
            mtime: stat.mtimeMs,
          });
        } catch { }
      }
    }

    if (fs.existsSync(baseDir)) {
      for (const file of fs.readdirSync(baseDir)) {
        if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(file)) continue;
        const full = path.join(baseDir, file);
        try {
          const stat = fs.statSync(full);
          if (!stat.isFile()) continue;
          const isLogo = /logo/i.test(file);
          items.push({
            id: `root/${file}`,
            name: file,
            url: `/images/${encodeURIComponent(file)}`,
            path: `/images/${file}`,
            category: isLogo ? "Logos" : "General",
            mtime: stat.mtimeMs,
          });
        } catch { }
      }
    }

    items.sort((a, b) => b.mtime - a.mtime);
    return NextResponse.json(items.map((item) => ({
      id: item.id,
      name: item.name,
      url: item.url,
      path: item.path,
      category: item.category,
    })));
  }

  if (params.resource === "leads") {
    const local = process.env.NODE_ENV === "production" ? [] : safeReadJson<LeadItem[]>("src/data/website/leads.json", []);
    if (!configured()) return NextResponse.json(local);
    try {
      const response = await laravel("/admin/leads", {}, true);
      if (!response.ok) return NextResponse.json({ error: "Unable to load the lead inbox." }, { status: response.status });
      const remote = await response.json() as LeadItem[];
      const ids = new Set(remote.map(lead => String(lead.id)));
      return NextResponse.json([...remote, ...local.filter(lead => !ids.has(String(lead.id)))]);
    } catch {
      return NextResponse.json({ error: "Unable to load the lead inbox." }, { status: 503 });
    }
  }

  if (params.resource === "studio") {
    try {
      const p = path.join(process.cwd(), "src/data/website/studio.json");
      const data = JSON.parse(fs.readFileSync(p, "utf8"));
      return NextResponse.json(data);
    } catch {
      return NextResponse.json({});
    }
  }

  if (params.resource === "logos") {
    try {
      const p = path.join(process.cwd(), "src/data/website/logos.json");
      const list = JSON.parse(fs.readFileSync(p, "utf8"));
      return NextResponse.json(list);
    } catch {
      return NextResponse.json([]);
    }
  }

  if (params.resource === "services") {
    return NextResponse.json(safeReadJson("src/data/website/services.json", []));
  }

  if (params.resource === "campaigns") {
    return NextResponse.json(safeReadJson("src/data/website/campaigns.json", []));
  }

  if (params.resource === "testimonials") {
    try {
      const p = path.join(process.cwd(), "src/data/website/testimonials.json");
      const list = JSON.parse(fs.readFileSync(p, "utf8"));
      return NextResponse.json(list);
    } catch {
      return NextResponse.json([]);
    }
  }

  if (params.resource === "projects") {
    try {
      const p = path.join(process.cwd(), "src/data/website/projects.json");
      const projects = JSON.parse(fs.readFileSync(p, "utf8"));
      return NextResponse.json(projects);
    } catch {
      return NextResponse.json([]);
    }
  }

  if (params.resource === "posts") {
    try {
      const p = path.join(process.cwd(), "src/data/website/articles.json");
      const articles = JSON.parse(fs.readFileSync(p, "utf8"));
      return NextResponse.json(articles);
    } catch {
      return NextResponse.json([]);
    }
  }

  if (params.resource === "images") {
    const defaultSlots = [
      // Home & Global sections
      { key: "footer_banner", group: "Home & Global", label: "Footer CTA Banner", url: "/images/creatox-immersive-brand-studio-hero.png" },
      { key: "our_story", group: "Home & Global", label: "Home: Our Story Artwork", url: "/images/creatox-our-story.png" },
      { key: "our_story_team", group: "Home & Global", label: "Home: Kannur Studio Team Photo", url: "/images/team/creatox team image .jpg.jpeg" },
      { key: "grand_malabar_expo", group: "Home & Global", label: "Home: Grand Malabar Expo Feature", url: "/images/expo-celebration-aaha-armaadam.webp" },
      { key: "malabar_jalolsavam", group: "Home & Global", label: "Home: Malabar Jalolsavam Feature", url: "/images/Creatox%20x%20jalolsavam%20copy.jpg.jpeg" },

      // Home Services Accordion cards
      { key: "service_branding-design", group: "Service Cards", label: "Branding & Design cover", url: "/images/download%20(12).jpeg" },
      { key: "service_social-media", group: "Service Cards", label: "Social Media cover", url: "/images/Creatoxx.jpeg" },
      { key: "service_web-design", group: "Service Cards", label: "Web Design cover", url: "/images/expertise/web-immersive.jpeg" },
      { key: "service_ads-campaigns", group: "Service Cards", label: "Ads & Campaigns cover", url: "/images/expertise/campaign-momentum.jpeg" },
      { key: "service_productions", group: "Service Cards", label: "Productions cover", url: "/images/expertise/productions-floating-red.png" },
      { key: "service_ecommerce", group: "Service Cards", label: "E-commerce cover", url: "/images/creatox,ecommerce.jpeg" },
      { key: "service_custom-software", group: "Service Cards", label: "Custom Software cover", url: "/images/custom-software-development.jpg" },

      // Inner Page Hero Banners
      { key: "hero_services", group: "Page Heroes", label: "Services Page Hero (/services/)", url: "/images/creatox-services-hero.jpg" },
      { key: "hero_blog", group: "Page Heroes", label: "Blog & Insights Hero (/blog/)", url: "/images/blog-magazine/hero-analytics.jpg" },
      { key: "hero_about", group: "Page Heroes", label: "About Us Page Hero (/about-us/)", url: "/images/creatox-blog-hero-studio.jpg" },
      { key: "hero_portfolio", group: "Page Heroes", label: "Portfolio Hero (/portfolio/)", url: "/images/Robotic%20Hands%20and%20Glowing%20Starburst%20Emblem.png" },
      { key: "hero_case_studies", group: "Page Heroes", label: "Case Studies Hero (/case-studies/)", url: "/images/creatox-case-studies-hero.jpg" },
      { key: "hero_clients", group: "Page Heroes", label: "Our Clients Hero (/our-clients/)", url: "/images/creatox-creative-studio-hero.png" },
      { key: "hero_our_team", group: "Page Heroes", label: "Our Team Hero (/our-team/)", url: "/images/team/creatox team image .jpg.jpeg" },
      { key: "hero_team_careers", group: "Page Heroes", label: "Life at Creatox Hero", url: "/images/creatox-team-full-studio.webp" },
      { key: "hero_careers", group: "Page Heroes", label: "Careers Hero (/career/)", url: "/images/creatox-careers-studio.jpg" },
      { key: "hero_contact", group: "Page Heroes", label: "Contact Us Hero (/contact-us/)", url: "/images/creatox-contact-hero-eye.jpg" },
      { key: "hero_crm", group: "Page Heroes", label: "CRM Solutions Hero", url: "/images/creatox-crm-solutions-hero.jpg" },
      { key: "hero_erp", group: "Page Heroes", label: "ERP & Automation Hero", url: "/images/creatox-erp-automation-hero.jpg" },
    ];
    const stored = await readImageOverrides();
    return NextResponse.json(defaultSlots.map(slot => ({ ...slot, url: stored[slot.key] || slot.url })));
  }

  return NextResponse.json([]);
}

export async function POST(request: Request, { params }: { params: { resource: string } }) {
  if (!resources.includes(params.resource)) return NextResponse.json({ error: "Invalid resource" }, { status: 404 });
  if (!sameOrigin(request) || !(await isAdmin())) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  if (params.resource === "media") {
    try {
      const contentType = request.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const payload = await request.json();
        if (payload.action === "delete" && typeof payload.id === "string") {
          const [folder, ...rest] = payload.id.split("/");
          const fileName = rest.join("/");
          if ((folder !== "uploads" && folder !== "team") || !fileName || fileName.includes("..") || fileName.includes("/") || fileName.includes("\\")) {
            return NextResponse.json({ error: "Only user-uploaded files in uploads/ or team/ can be deleted." }, { status: 400 });
          }
          const targetPath = path.join(process.cwd(), "public/images", folder, path.basename(fileName));
          if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
            fs.unlinkSync(targetPath);
          }
          return NextResponse.json({ ok: true, deleted: payload.id });
        }
        return NextResponse.json({ error: "Unsupported media action." }, { status: 400 });
      }

      if (Number(request.headers.get("content-length")) > 101 * 1024 * 1024) {
        return NextResponse.json({ error: "Upload must be 100 MB or smaller." }, { status: 413 });
      }
      const formData = await request.formData();
      const file = formData.get("file");
      const rawFolder = String(formData.get("folder") || "uploads");
      if (rawFolder === "testimonials") {
        if (process.env.NODE_ENV === "production") {
          return NextResponse.json({ error: "Sign in to upload review videos." }, { status: 403 });
        }
        if (!(file instanceof File) || !file.size || file.size > 100 * 1024 * 1024) {
          return NextResponse.json({ error: "Choose an MP4 video up to 100 MB." }, { status: 400 });
        }
        const header = Buffer.from(await file.slice(0, 12).arrayBuffer());
        if (!/\.mp4$/i.test(file.name) || header.toString("ascii", 4, 8) !== "ftyp") {
          return NextResponse.json({ error: "Choose a valid MP4 video." }, { status: 415 });
        }
        const directory = path.join(process.cwd(), "public", "videos", "testimonials");
        await fs.promises.mkdir(directory, { recursive: true });
        const fileName = `${randomUUID()}.mp4`;
        await fs.promises.writeFile(path.join(directory, fileName), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
        return NextResponse.json([{ url: `/videos/testimonials/${fileName}` }], { status: 201 });
      }
      const folder = rawFolder === "team" ? "team" : "uploads";

      if (!file || !(file instanceof File)) {
        return NextResponse.json({ error: "Please select an image file." }, { status: 400 });
      }
      if (file.size > 20 * 1024 * 1024) {
        return NextResponse.json({ error: "Image must be 20 MB or smaller." }, { status: 400 });
      }
      const extMatch = /\.(png|jpe?g|webp|gif)$/i.exec(file.name);
      if (!extMatch && !file.type.startsWith("image/")) {
        return NextResponse.json({ error: "Only PNG, JPEG, WebP, or GIF images are allowed." }, { status: 400 });
      }

      const ext = (extMatch?.[1] || file.type.split("/")[1] || "png").toLowerCase().replace("jpeg", "jpg");
      const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "image";
      const fileName = `${base}-${Date.now()}.${ext}`;
      const dir = path.join(process.cwd(), "public/images", folder);
      fs.mkdirSync(dir, { recursive: true });

      const buffer = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(path.join(dir, fileName), buffer);

      const record = {
        id: `${folder}/${fileName}`,
        name: fileName,
        url: `/images/${folder}/${fileName}`,
        path: `/images/${folder}/${fileName}`,
      };
      return NextResponse.json([record], { status: 201 });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to upload image") }, { status: 500 });
    }
  }

  if (params.resource === "team") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/team.json");
      let list = safeReadJson<TeamItem[]>("src/data/website/team.json", []);

      if (payload.action === "delete") {
        list = list.filter((m) => m.id !== payload.id);
      } else if (payload.action === "reorder" && Array.isArray(payload.orderIds)) {
        const rank = new Map<number, number>(payload.orderIds.map((id: number, idx: number) => [id, idx + 1]));
        list = list.map((m) => ({ ...m, order: rank.get(m.id) ?? m.order ?? 999 }));
      } else {
        const item = payload.member || payload;
        const trimmedName = String(item.name || "").trim();
        if (!trimmedName) {
          return NextResponse.json({ error: "Employee name is required." }, { status: 400 });
        }

        const existingIndex = item.id ? list.findIndex((m) => m.id === item.id) : -1;
        if (existingIndex >= 0) {
          list[existingIndex] = { ...list[existingIndex], ...item, name: trimmedName };
        } else {
          const nextId = list.length ? Math.max(...list.map((m) => Number(m.id) || 0)) + 1 : 1;
          const nextOrder = list.length ? Math.max(...list.map((m) => Number(m.order) || 0)) + 1 : 1;
          list.push({
            id: nextId,
            name: trimmedName,
            role: String(item.role || "").trim(),
            department: String(item.department || "Design").trim(),
            image: String(item.image || "").trim(),
            linkedin: String(item.linkedin || "").trim(),
            website: String(item.website || "").trim(),
            email: String(item.email || "").trim(),
            phone: String(item.phone || "").trim(),
            joinedDate: String(item.joinedDate || "").trim(),
            employmentType: String(item.employmentType || "Full-Time").trim(),
            order: Number(item.order) || nextOrder,
            active: item.active !== false,
          });
        }
      }

      list.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || (a.id ?? 0) - (b.id ?? 0));
      fs.writeFileSync(p, JSON.stringify(list, null, 2), "utf8");
      return NextResponse.json({ ok: true, team: list });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update team members") }, { status: 500 });
    }
  }

  if (params.resource === "leads") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/leads.json");
      const list = process.env.NODE_ENV === "production" ? [] : safeReadJson<LeadItem[]>("src/data/website/leads.json", []);
      const existingIndex = list.findIndex(lead => String(lead.id) === String(payload.id));
      if (existingIndex >= 0) {
        if (!["new", "contacted", "closed"].includes(payload.status)) return NextResponse.json({error: "Invalid status."}, {status: 400});
        list[existingIndex] = { ...list[existingIndex], status: payload.status };
        fs.writeFileSync(p, JSON.stringify(list, null, 2), "utf8");
        return NextResponse.json({ ok: true });
      }
      if (!configured()) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
      const response = await laravel("/admin/leads", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(payload)}, true);
      return NextResponse.json(await response.json(), {status: response.status});
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update lead status") }, { status: 500 });
    }
  }

  if (params.resource === "studio") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/studio.json");
      const current = JSON.parse(fs.readFileSync(p, "utf8"));
      const updated = {
        ...current,
        ...payload,
        socialLinks: {
          ...current.socialLinks,
          ...(payload.socialLinks || {})
        }
      };
      fs.writeFileSync(p, JSON.stringify(updated, null, 2), "utf8");
      return NextResponse.json({ ok: true, studio: updated });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update studio info") }, { status: 500 });
    }
  }

  if (params.resource === "logos") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/logos.json");
      let list = JSON.parse(fs.readFileSync(p, "utf8")) as IdItem[];

      if (payload.action === "delete") {
        list = list.filter((l) => l.id !== payload.id);
      } else {
        const item = payload.logo || payload;
        const existingIndex = list.findIndex((l) => l.id === item.id);
        if (existingIndex >= 0) {
          list[existingIndex] = { ...list[existingIndex], ...item };
        } else {
          const nextId = list.length ? Math.max(...list.map((l) => l.id || 0)) + 1 : 1;
          list.push({ ...item, id: item.id || nextId });
        }
      }

      fs.writeFileSync(p, JSON.stringify(list, null, 2), "utf8");
      return NextResponse.json({ ok: true, logos: list });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update logos") }, { status: 500 });
    }
  }

  if (params.resource === "services") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/services.json");
      let list = safeReadJson<{ id: string;[key: string]: unknown }[]>("src/data/website/services.json", []);

      if (payload.action === "delete") {
        list = list.filter((s) => s.id !== payload.id);
      } else {
        const item = payload.service || payload;
        const existingIndex = list.findIndex((s) => s.id === item.id);
        if (existingIndex >= 0) {
          list[existingIndex] = { ...list[existingIndex], ...item };
        } else {
          const nextNum = String(list.length + 1).padStart(2, "0");
          const id = item.id || `service-${Date.now()}`;
          list.push({ ...item, id, number: item.number || nextNum });
        }
      }

      fs.writeFileSync(p, JSON.stringify(list, null, 2), "utf8");
      return NextResponse.json({ ok: true, services: list });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update services") }, { status: 500 });
    }
  }

  if (params.resource === "campaigns") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/campaigns.json");
      let list = safeReadJson<SlugItem[]>("src/data/website/campaigns.json", []);

      if (payload.action === "delete") {
        list = list.filter((c) => c.slug !== payload.slug);
      } else {
        const item = payload.campaign || payload;
        const existingIndex = list.findIndex((c) => c.slug === item.slug);
        if (existingIndex >= 0) {
          list[existingIndex] = { ...list[existingIndex], ...item };
        } else {
          list.unshift(item);
        }
      }

      fs.writeFileSync(p, JSON.stringify(list, null, 2), "utf8");
      return NextResponse.json({ ok: true, campaigns: list });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update campaigns") }, { status: 500 });
    }
  }

  if (params.resource === "testimonials") {
    try {
      const payload = await request.json();
      const p = path.join(process.cwd(), "src/data/website/testimonials.json");
      let list = JSON.parse(fs.readFileSync(p, "utf8")) as IdItem[];

      if (payload.action === "delete") {
        list = list.filter((t) => t.id !== payload.id);
      } else {
        const item = payload.testimonial || payload;
        const existingIndex = list.findIndex((t) => t.id === item.id);
        if (existingIndex >= 0) {
          list[existingIndex] = { ...list[existingIndex], ...item };
        } else {
          const nextId = list.length ? Math.max(...list.map((t) => t.id || 0)) + 1 : 1;
          list.push({ ...item, id: item.id || nextId });
        }
      }

      fs.writeFileSync(p, JSON.stringify(list, null, 2), "utf8");
      return NextResponse.json({ ok: true, testimonials: list });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to update testimonials") }, { status: 500 });
    }
  }

  if (params.resource === "projects") {
    try {
      const projectData = await request.json();
      const p = path.join(process.cwd(), "src/data/website/projects.json");
      let projects = JSON.parse(fs.readFileSync(p, "utf8")) as SlugItem[];

      if (projectData.action === "delete") {
        projects = projects.filter((item) => item.slug !== projectData.slug);
      } else {
        const existingIndex = projects.findIndex((item) => item.slug === projectData.slug);
        if (existingIndex >= 0) {
          projects[existingIndex] = { ...projects[existingIndex], ...projectData };
        } else {
          projects.unshift(projectData);
        }
      }

      fs.writeFileSync(p, JSON.stringify(projects, null, 2), "utf8");
      return NextResponse.json({ ok: true, project: projectData });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to save project") }, { status: 500 });
    }
  }

  if (params.resource === "posts") {
    try {
      const postData = await request.json();
      const p = path.join(process.cwd(), "src/data/website/articles.json");
      let articles = JSON.parse(fs.readFileSync(p, "utf8")) as SlugItem[];

      if (postData.action === "delete") {
        articles = articles.filter((item) => item.slug !== postData.slug);
      } else {
        const existingIndex = articles.findIndex((item) => item.slug === postData.slug);
        if (existingIndex >= 0) {
          articles[existingIndex] = { ...articles[existingIndex], ...postData };
        } else {
          articles.unshift(postData);
        }
      }

      fs.writeFileSync(p, JSON.stringify(articles, null, 2), "utf8");
      return NextResponse.json({ ok: true, post: postData });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to save post") }, { status: 500 });
    }
  }

  if (params.resource === "images") {
    try {
      const payload = await request.json();
      const stored = readLocalImageOverrides();
      if (payload.action === "reset" && payload.key) {
        delete stored[payload.key];
      } else if (payload.key && payload.url) {
        stored[payload.key] = payload.url;
      }
      fs.writeFileSync(imageOverridesFile, JSON.stringify(stored, null, 2), "utf8");
      return NextResponse.json({ ok: true, images: stored });
    } catch (e: unknown) {
      return NextResponse.json({ error: errMsg(e, "Failed to save website image slot") }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true });
}
