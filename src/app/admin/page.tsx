"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown, Eye, EyeOff, Pencil, Search, Trash2 } from "lucide-react";
import { LayoutDashboard, FileText, ImageIcon, Inbox, Plus, ExternalLink, Upload, ArrowLeft, FolderKanban, MessageSquareQuote, Building2, Settings, Users, ArrowUp, ArrowDown, RotateCcw, Download, LogOut } from "lucide-react";
import { PageEditor } from "@/components/admin/PageEditor";
import { WebsiteImages } from "@/components/admin/WebsiteImages";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import { BrandLogo } from "@/components/BrandLogo";
import type { Post, Lead, Media } from "@/lib/cms/types";
import type { Testimonial } from "@/data/testimonials";
import { blogCategories } from "@/data/blog-categories";

function ArticleCategory({ value, existing, onChange }: { value: string; existing: string[]; onChange: (value: string) => void }) {
  const [adding, setAdding] = useState(false);
  const categories = Array.from(new Set(["General", ...blogCategories, ...existing, adding ? "" : value].filter(Boolean)));

  return (
    <>
      <label>
        Category
        <select value={adding ? "__custom__" : value || "General"} onChange={event => {
          const next = event.target.value;
          if (next === "__custom__") {
            setAdding(true);
            onChange("");
          } else {
            setAdding(false);
            onChange(next);
          }
        }}>
          {categories.map(category => <option key={category}>{category}</option>)}
          <option value="__custom__">Add a category…</option>
        </select>
      </label>
      {adding && <label>
        New category name
        <input required maxLength={80} value={value} onChange={event => onChange(event.target.value)} />
      </label>}
    </>
  );
}

export interface TeamMemberRecord {
  id: number;
  name: string;
  role: string;
  department: string;
  image: string;
  linkedin?: string;
  website?: string;
  email?: string;
  phone?: string;
  joinedDate?: string;
  employmentType?: string;
  order: number;
  active: boolean;
}

const blankTeamMember: TeamMemberRecord = {
  id: 0,
  name: "",
  role: "",
  department: "Design",
  image: "",
  linkedin: "",
  website: "",
  email: "",
  phone: "",
  joinedDate: new Date().toISOString().slice(0, 10),
  employmentType: "Full-Time",
  order: 99,
  active: true,
};

export interface ClientLogo {
  id: number;
  name: string;
  file: string;
  href?: string;
  active?: boolean;
}

export interface StudioData {
  name: string;
  tagline: string;
  phone1: string;
  phone2: string;
  whatsapp: string;
  email: string;
  address: string;
  addressShort: string;
  hours: string;
  established: string;
  directorName: string;
  directorImage: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
    pinterest: string;
    behance: string;
  };
}

export interface CampaignRecord {
  slug: string;
  title: string;
  description: string;
  image: string;
  gallery: string[];
}

export interface ServiceRecord {
  id: string;
  number: string;
  title: string;
  description: string;
  link: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  description: string;
  image: string;
  gallery: string[];
  tags: string[];
  facts?: { label: string; value: string }[];
  blocks?: { type: string; text: string }[];
}

const blankPost = { title: "", slug: "", excerpt: "", body: "", image: "", category: "Insights", status: "draft" } as Post;
const blankProject: ProjectData = {
  slug: "",
  title: "",
  description: "",
  image: "/images/creatox-immersive-brand-studio-hero.png",
  gallery: [],
  tags: ["branding"],
  facts: [
    { label: "Industry", value: "Creative" },
    { label: "Location", value: "Kannur, Kerala" },
    { label: "Year", value: "2025" }
  ],
  blocks: [
    { type: "heading", text: "Overview" },
    { type: "paragraph", text: "Detailed description of the creative work, process, and measurable outcomes delivered for the client." }
  ]
};

export default function Admin() {
  const [session, setSession] = useState<{ configured: boolean; authenticated: boolean } | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [tab, setTab] = useState("overview");
  const [adminUsers, setAdminUsers] = useState<{ id: number; name: string; email: string }[] | null>(null);
  const [adminUsersError, setAdminUsersError] = useState("");
  const [adminUsersRevision, setAdminUsersRevision] = useState(0);
  const canViewAdminUsers = session?.authenticated && tab === "admin-users";
  useEffect(() => {
    if (!canViewAdminUsers) return;
    const controller = new AbortController();
    setAdminUsersError("");
    fetch("/api/cms/admin-users/", { cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Unable to load admin users.");
        setAdminUsers(await response.json());
      })
      .catch(error => { if (!controller.signal.aborted) setAdminUsersError(error.message); });
    return () => controller.abort();
  }, [canViewAdminUsers, adminUsersRevision]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [logos, setLogos] = useState<ClientLogo[]>([]);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [team, setTeam] = useState<TeamMemberRecord[]>([]);
  const [studio, setStudio] = useState<StudioData | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [media, setMedia] = useState<Media[]>([]);

  const [editor, setEditor] = useState<Post | null>(null);
  const [projectEditor, setProjectEditor] = useState<ProjectData | null>(null);
  const [testimonialEditor, setTestimonialEditor] = useState<Testimonial | null>(null);
  const [logoEditor, setLogoEditor] = useState<ClientLogo | null>(null);
  const [serviceEditor, setServiceEditor] = useState<ServiceRecord | null>(null);
  const [campaignEditor, setCampaignEditor] = useState<CampaignRecord | null>(null);
  const [worksEditor, setWorksEditor] = useState<ProjectData | null>(null);
  const [teamEditor, setTeamEditor] = useState<TeamMemberRecord | null>(null);
  const [teamDeptFilter, setTeamDeptFilter] = useState("All");
  const [mediaPickerConfig, setMediaPickerConfig] = useState<{
    isOpen: boolean;
    title: string;
    currentValue: string;
    onSelect: (url: string) => void;
  }>({
    isOpen: false,
    title: "Select Image",
    currentValue: "",
    onSelect: () => { },
  });

  const openMediaPicker = (title: string, currentValue: string, onSelect: (url: string) => void) => {
    setMediaPickerConfig({
      isOpen: true,
      title,
      currentValue: currentValue || "",
      onSelect,
    });
  };
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [blogHeroUrl, setBlogHeroUrl] = useState("/images/creatox-blog-hero-tunnel.webp");

  useEffect(() => {
    fetch("/api/images/", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Record<string, string>>) : ({} as Record<string, string>)))
      .then((data) => {
        if (data["hero_blog"]) setBlogHeroUrl(data["hero_blog"]);
      })
      .catch(() => { });
  }, []);

  async function updateBlogHero(url: string) {
    setBusy(true);
    try {
      await api("images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "hero_blog", url }),
      });
      setBlogHeroUrl(url);
      setNotice("Blog hero image updated successfully! Refresh /blog/ to see it.");
    } catch (err) {
      setNotice((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function resetBlogHero() {
    if (!confirm("Revert the blog hero back to the default 3D tunnel image?")) return;
    setBusy(true);
    try {
      await api("images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", key: "hero_blog" }),
      });
      setBlogHeroUrl("/images/creatox-blog-hero-tunnel.webp");
      setNotice("Blog hero restored to default 3D tunnel image.");
    } catch (err) {
      setNotice((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function api(path: string, init?: RequestInit) {
    const cleanPath = path.replace(/^\/|\/$/g, "");
    const response = await fetch(`/api/cms/${cleanPath}/`, init);
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 401) {
        setSession((s) => (s ? { ...s, authenticated: false } : { configured: true, authenticated: false }));
      }
      throw new Error(data.error || data.message || "Please try again.");
    }
    return data;
  }

  async function load() {
    try {
      const [p, pr, test, lg, tm, st, l, m, svc, cmp] = await Promise.all([
        api("posts").catch(() => []),
        api("projects").catch(() => []),
        api("testimonials").catch(() => []),
        api("logos").catch(() => []),
        api("team").catch(() => []),
        api("studio").catch(() => null),
        api("leads").catch(() => []),
        api("media").catch(() => []),
        api("services").catch(() => []),
        api("campaigns").catch(() => [])
      ]);

      // Normalize blog articles so excerpt, body, and status load properly into the editor
      const normalizedPosts = (p || []).map((item: any, idx: number) => ({
        id: item.id || String(idx + 1),
        slug: item.slug || "",
        title: item.title || "",
        excerpt: item.excerpt || item.description || "",
        description: item.description || item.excerpt || "",
        body: item.body || (Array.isArray(item.blocks) ? item.blocks.map((b: any) => b.text || "").join("\n\n") : item.description || ""),
        image: item.image || "",
        category: item.category || "General",
        status: item.status || "published",
        created_at: item.date || item.created_at || new Date().toISOString(),
        blocks: item.blocks,
      }));

      setPosts(normalizedPosts);
      const hiddenCaseStudies = new Set(["sdh-interiors", "renoworth", "renovearth", "kannur-botanical-identity"]);
      setProjects((pr || []).filter((p: any) => p.active !== false && !hiddenCaseStudies.has(p.slug) && !/renoworth|renovearth/i.test(p.title || "")));
      setTestimonials(test || []);
      setLogos(lg || []);
      setServices(svc || []);
      setCampaigns(cmp || []);
      setTeam(tm || []);
      setStudio(st || null);
      setLeads(l || []);
      setMedia(m || []);
    } catch (error) {
      setNotice((error as Error).message);
    }
  }

  useEffect(() => {
    fetch("/api/cms/session/")
      .then((r) => r.json())
      .then((data) => {
        setSession(data);
        if (data?.authenticated) {
          void load();
        }
      })
      .catch(() => {
        setSession({ configured: true, authenticated: false });
      });
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowPassword(false);
    setBusy(true);
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    if (!email || !password) {
      setNotice("Please enter both email and password.");
      setBusy(false);
      return;
    }

    try {
      await api("session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      setSession({ configured: true, authenticated: true });
      setNotice("");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    try {
      await api("session", { method: "DELETE" });
    } catch {
      // ignore
    } finally {
      setSession({ configured: true, authenticated: false });
      setBusy(false);
    }
  }

  async function createAdmin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setNotice("");
    try {
      const account = await api("admin-users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
      });
      form.reset();
      setAdminUsersRevision(revision => revision + 1);
      setNotice(`Admin account created for ${account.email}.`);
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function savePost(event: FormEvent) {
    event.preventDefault();
    if (!editor) return;
    setBusy(true);
    try {
      const payload = {
        ...editor,
        description: editor.excerpt || (editor as any).description || "",
        blocks:
          editor.body
            ? editor.body.split("\n\n").filter(Boolean).map((text) => ({ type: "paragraph", text }))
            : (editor as any).blocks || [],
      };
      await api("posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      setEditor(null);
      setNotice("Article saved successfully.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function deletePost(slug: string, title: string) {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    setBusy(true);
    try {
      await api("posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", slug })
      });
      setEditor(null);
      setNotice("Article deleted.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function saveProject(event: FormEvent) {
    event.preventDefault();
    if (!projectEditor) return;
    setBusy(true);
    try {
      await api("projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectEditor)
      });
      setProjectEditor(null);
      setNotice("Project saved successfully.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteProject(slug: string, title: string) {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    setBusy(true);
    try {
      await api("projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", slug })
      });
      setProjectEditor(null);
      setNotice("Case study deleted.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function saveTestimonial(event: FormEvent) {
    event.preventDefault();
    if (!testimonialEditor) return;
    setBusy(true);
    try {
      await api("testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testimonial: testimonialEditor })
      });
      setTestimonialEditor(null);
      setNotice("Client story saved successfully.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function uploadTestimonialVideo(file: File) {
    if (!/\.mp4$/i.test(file.name) || !file.size || file.size > 100 * 1024 * 1024) {
      setNotice("Choose an MP4 video up to 100 MB.");
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("folder", "testimonials");
      const [upload] = await api("media", { method: "POST", body: form });
      setTestimonialEditor(current => current ? { ...current, videoUrl: upload.url } : current);
      setNotice("Video uploaded. Save the review to publish it.");
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteTestimonial(id: number) {
    if (!confirm("Are you sure you want to delete this client story?")) return;
    setBusy(true);
    try {
      await api("testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id })
      });
      setNotice("Client story deleted.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function saveLogo(event: FormEvent) {
    event.preventDefault();
    if (!logoEditor) return;
    setBusy(true);
    try {
      await api("logos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logo: logoEditor })
      });
      setLogoEditor(null);
      setNotice("Client logo saved successfully.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function saveService(event: FormEvent) {
    event.preventDefault();
    if (!serviceEditor) return;
    setBusy(true);
    try {
      await api("services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: serviceEditor })
      });
      setServiceEditor(null);
      setNotice("Service saved successfully.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteService(id: string) {
    if (!confirm("Are you sure you want to remove this service?")) return;
    setBusy(true);
    try {
      await api("services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id })
      });
      setServiceEditor(null);
      setNotice("Service deleted.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteLogo(id: number) {
    if (!confirm("Are you sure you want to remove this client logo?")) return;
    setBusy(true);
    try {
      await api("logos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id })
      });
      setNotice("Client logo removed.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function saveTeamMember(event: FormEvent) {
    event.preventDefault();
    if (!teamEditor) return;
    setBusy(true);
    try {
      await api("team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ member: teamEditor })
      });
      setTeamEditor(null);
      setNotice(teamEditor.id ? "Team member updated." : "New team member onboarded to /our-team/.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteTeamMember(id: number, name: string) {
    if (!confirm(`Remove ${name} from the team directory?`)) return;
    setBusy(true);
    try {
      await api("team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id })
      });
      setNotice(`${name} removed from team.`);
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function moveTeamMember(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= team.length) return;
    const reordered = [...team];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    const orderIds = reordered.map((m) => m.id);
    setTeam(reordered.map((m, idx) => ({ ...m, order: idx + 1 })));
    try {
      await api("team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reorder", orderIds })
      });
    } catch (error) {
      setNotice((error as Error).message);
      await load();
    }
  }

  async function uploadTeamPortrait(file?: File) {
    if (!file || !teamEditor) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("folder", "team");
      const result = await api("media", { method: "POST", body: form });
      setTeamEditor({ ...teamEditor, image: result[0].url });
      setNotice("Portrait saved locally to /images/team/.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function saveStudio(event: FormEvent) {
    event.preventDefault();
    if (!studio) return;
    setBusy(true);
    try {
      await api("studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studio)
      });
      setNotice("Studio settings updated across the entire website.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function upload(file?: File) {
    if (!file) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.set("file", file);
      const result = await api("media", { method: "POST", body: form });
      if (editor) setEditor({ ...editor, image: result[0].url });
      if (projectEditor) setProjectEditor({ ...projectEditor, image: result[0].url });
      setNotice("Image uploaded. URL copied.");
      await load();
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function exportLeadsToCsv() {
    if (!leads || leads.length === 0) {
      setNotice("No client enquiries found to export.");
      return;
    }

    const headers = [
      "Lead ID",
      "Date",
      "Name",
      "Email",
      "Phone",
      "Service Requested",
      "Status",
      "Client Message",
    ];

    const escapeCsv = (val: unknown) => {
      if (val === null || val === undefined) return '""';
      let str = String(val);
      // Neutralize spreadsheet formula injection characters (=, +, -, @)
      if (/^[=+@-]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""')}"`;
    };

    const rows = leads.map((l) => [
      escapeCsv(l.id),
      escapeCsv(l.created_at ? new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : ""),
      escapeCsv(l.name),
      escapeCsv(l.email),
      escapeCsv(l.phone),
      escapeCsv(l.service || "General enquiry"),
      escapeCsv(l.status),
      escapeCsv(l.message),
    ].join(","));

    // Prepend UTF-8 BOM (\uFEFF) for seamless Microsoft Excel Unicode compatibility
    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const today = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `creatox-leads-${today}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setNotice(`Exported ${leads.length} lead${leads.length === 1 ? "" : "s"} to creatox-leads-${today}.csv`);
  }

  const uploadField = (
    <label className="cms-upload">
      <Upload size={18} /> {busy ? "Uploading…" : "Upload image"}
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        disabled={busy}
        onChange={(e) => {
          void upload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </label>
  );

  if (!session) {
    return (
      <div className="cms-login">
        <p style={{ color: "#fff" }}>{notice || "Opening your studio…"}</p>
      </div>
    );
  }

  if (!session.authenticated) {
    return (
      <div className="cms-login">
        <div className="cms-login-card">
          <img src="/images/Creatox%20Logo-%20new.png" alt="Creatox" />
          <span className="cms-eyebrow">YOUR CREATIVE CONTROL ROOM</span>
          <h1>
            Welcome to<br />your studio.
          </h1>
          <p>Manage stories, images and new opportunities in one place.</p>
          <form onSubmit={login}>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="username"
                placeholder="admin@creatoxdesigns.com"
                required
              />
            </label>
            <div className="cms-login-password">
              <label htmlFor="cms-login-password">Password</label>
              <div className="cms-login-password-field">
                <input
                  id="cms-login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  required
                />
                <button
                  type="button"
                  aria-controls="cms-login-password"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(visible => !visible)}
                >
                  {showPassword ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
                </button>
              </div>
            </div>
            <button disabled={busy}>
              {busy ? "Signing in…" : "Sign in to studio →"}
            </button>
          </form>
          {notice && (
            <p role="status" style={{ color: "#dc0208", fontWeight: 600, marginTop: "14px" }}>
              {notice}
            </p>
          )}
          <a href="/">← Back to website</a>
        </div>
      </div>
    );
  }

  const serviceQuery = search.trim().toLowerCase();
  const filteredServices = services.filter(service =>
    `${service.number} ${service.title} ${service.description} ${service.link}`.toLowerCase().includes(serviceQuery)
  );

  return (
    <div className="cms-shell">
      <aside className="cms-sidebar" data-open={navigationOpen}>
        <a href="/admin/" className="cms-brand" aria-label="Creatox Studio admin home">
          <BrandLogo className="cms-brand-image" />
        </a>
        <button
          type="button"
          className="cms-navigation-toggle"
          aria-expanded={navigationOpen}
          aria-controls="cms-navigation"
          onClick={() => setNavigationOpen(open => !open)}
        >
          Studio menu <ChevronDown size={16} aria-hidden="true" />
        </button>
        <nav id="cms-navigation" aria-label="Studio sections">
          {[
            ["overview", "Overview", LayoutDashboard],
            ["projects", "Case studies", FolderKanban],
            ["works", "Works", ImageIcon],
            ["campaigns", "Campaigns", FolderKanban],
            ["services", "Services", FolderKanban],
            ["testimonials", "Client stories", MessageSquareQuote],
            ["logos", "Client logos", Building2],
            ["team", "Team members", Users],
            ["posts", "Blog articles", FileText],
            ["studio", "Studio settings", Settings],
            ["admin-users", "Admin users", Users],
            ["pages", "Pages & sections", FileText],
            ["media", "Media library", ImageIcon],
            ["leads", "Lead inbox", Inbox],
          ].map(([key, title, Icon]) => {
            const NavIcon = Icon as typeof Inbox;
            return (
              <button
                key={String(key)}
                type="button"
                className={tab === key ? "active" : ""}
                aria-current={tab === key ? "page" : undefined}
                onClick={() => {
                  setTab(String(key));
                  setNavigationOpen(false);
                  setEditor(null);
                  setProjectEditor(null);
                  setWorksEditor(null);
                  setCampaignEditor(null);
                  setServiceEditor(null);
                  setTestimonialEditor(null);
                  setLogoEditor(null);
                  setTeamEditor(null);
                  setTeamDeptFilter("All");
                  setSearch("");
                  setNotice("");
                }}
              >
                  <NavIcon size={19} aria-hidden="true" />
                {String(title)}
              </button>
            );
          })}
        </nav>
        <div className="cms-sidebar-actions">
        <a href="/" target="_blank" rel="noreferrer">
          <ExternalLink size={16} /> View website
        </a>
        <button
          type="button"
          onClick={logout}
        >
          <LogOut size={16} /> Sign out
        </button>
        </div>
      </aside>

      <div className="cms-main">
        <header>
          <div>
            <span className="cms-eyebrow">CREATOX CONTENT STUDIO</span>
            <h1>
              {serviceEditor
                ? serviceEditor.id ? "Edit service" : "New service"
                : projectEditor
                ? projectEditor.slug ? "Edit case study" : "Create new case study"
                : testimonialEditor
                  ? testimonialEditor.id ? "Edit client story" : "Add new client story"
                  : logoEditor
                    ? logoEditor.id ? "Edit client logo" : "Add new client logo"
                    : teamEditor
                      ? teamEditor.id ? `Edit ${teamEditor.name}` : "Onboard new team member"
                      : editor
                        ? editor.id ? "Edit article" : "Write a new story"
                        : (
                          {
                            overview: "Studio overview",
                            projects: "Case studies",
                            works: "Works",
                            campaigns: "Campaigns",
                            services: "Services",
                            testimonials: "Client video stories",
                            logos: "Client & partner logos",
                            team: "Team members",
                            studio: "Studio & global contact info",
                            "admin-users": "Admin users",
                            pages: "Pages & sections",
                            posts: "Blog articles",
                            media: "Media library",
                            leads: "Your next opportunities",
                          } as Record<string, string>
                        )[tab]}
            </h1>
            <p>
              {tab === "admin-users"
                ? "Give another person their own sign-in to manage the website."
                : tab === "services"
                ? "Manage the titles, descriptions, and links in your service directory."
                : projectEditor
                ? "Manage case studies, cover visuals, facts, and editorial gallery."
                : testimonialEditor
                  ? "Manage client stories shown on the homepage carousel."
                  : logoEditor
                    ? "Manage partner logos appearing on the homepage 3D marquee."
                    : teamEditor
                      ? "Add new hires, update designations, upload portraits, or toggle visibility on /our-team/."
                      : editor
                        ? "Save a draft or publish it to your website."
                        : tab === "team"
                          ? "Manage employees, leadership, designations, and portraits displayed on the /our-team/ page."
                          : tab === "studio"
                            ? "Manage agency phone numbers, official studio address, hours, and social media channels."
                            : "Your website, thoughtfully managed."}
            </p>
          </div>

          {tab === "projects" && !projectEditor && (
            <button
              onClick={() => {
                setProjectEditor({ ...blankProject });
              }}
            >
              <Plus size={18} /> New case study
            </button>
          )}

          {tab === "testimonials" && !testimonialEditor && (
            <button
              onClick={() => {
                setTestimonialEditor({ id: 0, title: "", videoUrl: "" });
              }}
            >
              <Plus size={18} /> New story
            </button>
          )}

          {tab === "campaigns" && !campaignEditor && (
            <button
              onClick={() =>
                setCampaignEditor({ slug: "", title: "", description: "", image: "", gallery: [] })
              }
            >
              <Plus size={18} /> New campaign
            </button>
          )}

          {tab === "logos" && !logoEditor && (
            <button
              onClick={() => {
                setLogoEditor({ id: 0, name: "", file: "", href: "", active: true });
              }}
            >
              <Plus size={18} /> New logo
            </button>
          )}

          {tab === "services" && !serviceEditor && (
            <button
              onClick={() => {
                const nextNum = String(services.length + 1).padStart(2, "0");
                setServiceEditor({ id: "", number: nextNum, title: "", description: "", link: "/service/" });
              }}
            >
              <Plus size={18} /> New service
            </button>
          )}

          {tab === "team" && !teamEditor && (
            <button
              onClick={() => {
                setTeamEditor({ ...blankTeamMember, order: team.length + 1 });
              }}
            >
              <Plus size={18} /> Onboard member
            </button>
          )}

          {tab === "posts" && !editor && (
            <button onClick={() => setEditor({ ...blankPost })}>
              <Plus size={18} /> New article
            </button>
          )}

          {tab === "leads" && (
            <button
              type="button"
              onClick={exportLeadsToCsv}
              disabled={!leads.length}
              title={leads.length ? "Download all client contact inquiries as a CSV spreadsheet" : "No enquiries to export"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#16a34a",
                borderColor: "#15803d",
                color: "#ffffff"
              }}
            >
              <Download size={18} /> Export Leads to CSV ({leads.length})
            </button>
          )}

          {tab === "media" && uploadField}
        </header>

        {notice && <div className="cms-notice" role="status">{notice}</div>}

        {tab === "admin-users" && (
          <>
          <section className="cms-editor cms-service-editor" aria-labelledby="cms-admin-directory">
            <h2 id="cms-admin-directory" className="cms-admin-directory-heading">Existing admin users</h2>
            {adminUsersError ? <p role="status">{adminUsersError}</p> : adminUsers === null ? (
              <p role="status">Loading admin users…</p>
            ) : (
              <ul className="cms-admin-directory">
                {adminUsers.map(user => <li key={user.id}><strong>{user.name}</strong><span>{user.email}</span></li>)}
              </ul>
            )}
          </section>
          <form className="cms-editor cms-service-editor cms-admin-create" onSubmit={createAdmin}>
            <label>Name<input name="name" autoComplete="off" required maxLength={120} /></label>
            <label>Email<input name="email" type="email" autoComplete="off" required maxLength={254} /></label>
            <label>
              Password
              <input name="password" type="password" autoComplete="new-password" required minLength={12} maxLength={72} />
              <small>Use at least 12 characters. This account will have full website administration access.</small>
            </label>
            <button type="submit" disabled={busy}><Plus size={17} aria-hidden="true" /> {busy ? "Creating…" : "Create admin"}</button>
          </form>
          </>
        )}

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <>
            <div className="cms-stats">
              <article>
                <span>Featured projects</span>
                <strong>{projects.length}</strong>
              </article>
              <article>
                <span>Client stories</span>
                <strong>{testimonials.length}</strong>
              </article>
              <article>
                <span>Client logos</span>
                <strong>{logos.length}</strong>
              </article>
              <article>
                <span>Published stories</span>
                <strong>{posts.filter((p) => p.status === "published").length}</strong>
              </article>
            </div>

            <h2 className="cms-overview-heading">Recent projects</h2>
            {projects.slice(0, 4).map((p) => (
              <div className="cms-row" key={p.slug}>
                <div>
                  <strong>{p.title}</strong>
                  <small>/portfolio/{p.slug}</small>
                </div>
                <span className="cms-badge">{p.tags?.[0] || "Case Study"}</span>
                <button className="cms-secondary" onClick={() => {
                  setTab("projects");
                  setProjectEditor({ ...p });
                }}>
                  Edit project
                </button>
              </div>
            ))}
          </>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          projectEditor ? (
            <form className="cms-editor" onSubmit={saveProject}>
              <button
                type="button"
                className="cms-secondary"
                onClick={() => {
                  if (confirm("Leave project editor? Unsaved changes will be lost.")) {
                    setProjectEditor(null);
                  }
                }}
              >
                <ArrowLeft size={16} /> All case studies
              </button>

              <div className="cms-editor-grid">
                <div>
                  <label>
                    Project title
                    <input
                      required
                      maxLength={120}
                      value={projectEditor.title}
                      onChange={(e) =>
                        setProjectEditor({
                          ...projectEditor,
                          title: e.target.value,
                          slug: projectEditor.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
                        })
                      }
                    />
                  </label>

                  <label>
                    URL slug
                    <input
                      required
                      pattern="[a-z0-9]+(-[a-z0-9]+)*"
                      value={projectEditor.slug}
                      onChange={(e) =>
                        setProjectEditor({ ...projectEditor, slug: e.target.value })
                      }
                    />
                  </label>

                  <label>
                    Project summary
                    <textarea
                      required
                      maxLength={600}
                      rows={4}
                      value={projectEditor.description}
                      onChange={(e) =>
                        setProjectEditor({ ...projectEditor, description: e.target.value })
                      }
                    />
                  </label>

                  <label>
                    Primary case study paragraph
                    <textarea
                      rows={8}
                      value={projectEditor.blocks?.[1]?.text || ""}
                      onChange={(e) => {
                        const newBlocks = [...(projectEditor.blocks || [])];
                        if (!newBlocks[1]) newBlocks[1] = { type: "paragraph", text: "" };
                        newBlocks[1].text = e.target.value;
                        setProjectEditor({ ...projectEditor, blocks: newBlocks });
                      }}
                    />
                  </label>
                </div>

                <aside>
                  <label>
                    Cover image URL
                    <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                      <input
                        required
                        value={projectEditor.image}
                        onChange={(e) =>
                          setProjectEditor({ ...projectEditor, image: e.target.value })
                        }
                        style={{ flex: 1 }}
                      />
                      <button
                        type="button"
                        className="cms-secondary"
                        onClick={() =>
                          openMediaPicker("Choose Project Cover Image", projectEditor.image, (url) =>
                            setProjectEditor({ ...projectEditor, image: url })
                          )
                        }
                        style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 12, padding: "6px 10px" }}
                      >
                        <ImageIcon size={14} /> Library
                      </button>
                    </div>
                  </label>
                  {projectEditor.image && (
                    <img className="cms-cover" src={projectEditor.image} alt="Project cover preview" />
                  )}

                  <label>
                    Tags (comma separated)
                    <input
                      value={(projectEditor.tags || []).join(", ")}
                      onChange={(e) =>
                        setProjectEditor({
                          ...projectEditor,
                          tags: e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                        })
                      }
                    />
                  </label>

                  <label>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span>Gallery Images</span>
                      <button
                        type="button"
                        className="cms-secondary"
                        onClick={() =>
                          openMediaPicker("Add Image to Project Gallery", "", (url) => {
                            if (!projectEditor.gallery?.includes(url)) {
                              setProjectEditor({
                                ...projectEditor,
                                gallery: [...(projectEditor.gallery || []), url],
                              });
                            }
                          })
                        }
                        style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, padding: "3px 8px" }}
                      >
                        <Plus size={13} /> Add Image
                      </button>
                    </div>

                    {projectEditor.gallery && projectEditor.gallery.length > 0 && (
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginBottom: 8 }}>
                        {projectEditor.gallery.map((imgUrl, gIdx) => (
                          <div key={gIdx} style={{ position: "relative", borderRadius: 6, overflow: "hidden", background: "#111", aspectRatio: "16/10" }}>
                            <img src={imgUrl} alt={`Gallery ${gIdx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = (projectEditor.gallery || []).filter((_, i) => i !== gIdx);
                                setProjectEditor({ ...projectEditor, gallery: updated });
                              }}
                              style={{
                                position: "absolute",
                                top: 3,
                                right: 3,
                                background: "rgba(0,0,0,0.75)",
                                border: "none",
                                color: "#f87171",
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                fontSize: 11,
                                padding: 0
                              }}
                              title="Remove image"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <textarea
                      rows={3}
                      placeholder="Or paste URLs separated by newlines"
                      value={(projectEditor.gallery || []).join("\n")}
                      onChange={(e) =>
                        setProjectEditor({
                          ...projectEditor,
                          gallery: e.target.value.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean)
                        })
                      }
                      style={{ fontSize: 12 }}
                    />
                  </label>

                  <button disabled={busy}>
                    {busy ? "Saving…" : "Save project"}
                  </button>
                </aside>
              </div>
            </form>
          ) : (
            <>
              <input
                className="cms-search"
                placeholder="Search projects by title or category…"
                aria-label="Search projects"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="cms-row-header">
                <span>Project</span>
                <span>Category</span>
                <span>Action</span>
                <span>Live Link</span>
              </div>
              {projects
                .filter((p) =>
                  p.title.toLowerCase().includes(search.toLowerCase()) ||
                  (p.tags || []).some((t) => t.toLowerCase().includes(search.toLowerCase()))
                )
                .map((p) => (
                  <div className="cms-row" key={p.slug}>
                    <div>
                      <strong>{p.title}</strong>
                      <small>/portfolio/{p.slug}/</small>
                    </div>
                    <span className="cms-badge">{p.tags?.[0] || "Branding"}</span>
                    <button className="cms-secondary" onClick={() => setProjectEditor({ ...p })}>
                      Edit project
                    </button>
                    <button
                      type="button"
                      className="cms-danger"
                      onClick={() => deleteProject(p.slug, p.title)}
                      disabled={busy}
                    >
                      Delete
                    </button>
                    <a href={`/portfolio/${p.slug}/`} target="_blank" rel="noreferrer">
                      View ↗
                    </a>
                  </div>
                ))}
            </>
          )
        )}

        {/* WORKS TAB */}
        {tab === "works" && (
          worksEditor ? (
            <form
              className="cms-editor"
              style={{ maxWidth: 680 }}
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await api("projects", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(worksEditor),
                  });
                  setWorksEditor(null);
                  setNotice("Works images saved.");
                  await load();
                } catch (err) {
                  setNotice((err as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <button
                type="button"
                className="cms-secondary"
                onClick={() => setWorksEditor(null)}
              >
                <ArrowLeft size={16} /> All works
              </button>
              <h3 style={{ marginTop: 20 }}>{worksEditor.title} — Images</h3>
              <label>
                Cover Image
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                  {worksEditor.image && (
                    <img
                      src={worksEditor.image}
                      alt={worksEditor.title}
                      style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 6, border: "1px solid #ddd" }}
                    />
                  )}
                  <input
                    value={worksEditor.image || ""}
                    onChange={(e) => setWorksEditor({ ...worksEditor, image: e.target.value })}
                  />
                  <button
                    type="button"
                    className="cms-secondary"
                    onClick={() =>
                      setMediaPickerConfig({
                        isOpen: true,
                        title: "Choose Cover Image",
                        currentValue: worksEditor.image || "",
                        onSelect: (url: string) => setWorksEditor((prev) => (prev ? { ...prev, image: url } : prev)),
                      })
                    }
                  >
                    Choose
                  </button>
                </div>
              </label>

              <div style={{ marginTop: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <strong>Gallery Images ({(worksEditor.gallery || []).length})</strong>
                  <button
                    type="button"
                    className="cms-secondary"
                    onClick={() =>
                      setMediaPickerConfig({
                        isOpen: true,
                        title: "Add Gallery Image",
                        currentValue: "",
                        onSelect: (url: string) =>
                          setWorksEditor((prev) =>
                            prev ? { ...prev, gallery: [...(prev.gallery || []), url] } : prev
                          ),
                      })
                    }
                  >
                    <Plus size={16} /> Add Gallery Image
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
                  {(worksEditor.gallery || []).map((img, idx) => (
                    <div key={`${img}-${idx}`} style={{ position: "relative", border: "1px solid #e5e5e5", borderRadius: 8, overflow: "hidden", background: "#fafafa" }}>
                      <img src={img} alt="" style={{ width: "100%", height: 90, objectFit: "cover", display: "block" }} />
                      <button
                        type="button"
                        className="cms-danger"
                        style={{ width: "100%", padding: "4px 6px", fontSize: 12, borderRadius: 0 }}
                        onClick={() =>
                          setWorksEditor({
                            ...worksEditor,
                            gallery: (worksEditor.gallery || []).filter((_, i) => i !== idx),
                          })
                        }
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="cms-actions" style={{ marginTop: 20 }}>
                <button type="submit" disabled={busy}>
                  {busy ? "Saving..." : "Save Images"}
                </button>
              </div>
            </form>
          ) : (
            <div className="cms-list">
              {projects.map((p) => (
                <div key={p.slug} className="cms-row">
                  <div>
                    <strong>{p.title}</strong>
                    <small>/works/{p.slug}/ · {(p.gallery || []).length} gallery image(s)</small>
                  </div>
                  <span className="cms-badge">{p.tags?.[0] || "Work"}</span>
                  <button
                    type="button"
                    className="cms-secondary"
                    onClick={() => setWorksEditor({ ...p })}
                  >
                    Edit images
                  </button>
                  <a href={`/works/${p.slug}/`} target="_blank" rel="noreferrer">
                    View ↗
                  </a>
                </div>
              ))}
              {!projects.length && <p>No works found.</p>}
            </div>
          )
        )}

        {/* CAMPAIGNS TAB */}
        {tab === "campaigns" && (
          campaignEditor ? (
            <form
              className="cms-editor"
              style={{ maxWidth: 680 }}
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const slug =
                    campaignEditor.slug ||
                    campaignEditor.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                  await api("campaigns", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ campaign: { ...campaignEditor, slug } }),
                  });
                  setCampaignEditor(null);
                  setNotice("Campaign saved successfully.");
                  await load();
                } catch (err) {
                  setNotice((err as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <button
                type="button"
                className="cms-secondary"
                onClick={() => setCampaignEditor(null)}
              >
                <ArrowLeft size={16} /> All campaigns
              </button>

              <div style={{ marginTop: 24 }}>
                <div className="cms-row">
                  <label>
                    Title
                    <input
                      required
                      value={campaignEditor.title}
                      onChange={(e) => setCampaignEditor({ ...campaignEditor, title: e.target.value })}
                    />
                  </label>
                  <label>
                    Slug
                    <input
                      placeholder="e.g. malabar-jalolsavam"
                      value={campaignEditor.slug}
                      onChange={(e) => setCampaignEditor({ ...campaignEditor, slug: e.target.value })}
                    />
                  </label>
                </div>

                <label>
                  Description
                  <textarea
                    rows={3}
                    value={campaignEditor.description}
                    onChange={(e) => setCampaignEditor({ ...campaignEditor, description: e.target.value })}
                  />
                </label>

                <label>
                  Cover Image
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                    {campaignEditor.image && (
                      <img
                        src={campaignEditor.image}
                        alt={campaignEditor.title}
                        style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 6, border: "1px solid #ddd" }}
                      />
                    )}
                    <input
                      value={campaignEditor.image || ""}
                      onChange={(e) => setCampaignEditor({ ...campaignEditor, image: e.target.value })}
                    />
                    <button
                      type="button"
                      className="cms-secondary"
                      onClick={() =>
                        setMediaPickerConfig({
                          isOpen: true,
                          title: "Choose Cover Image",
                          currentValue: campaignEditor.image || "",
                          onSelect: (url: string) => setCampaignEditor((prev) => (prev ? { ...prev, image: url } : prev)),
                        })
                      }
                    >
                      Choose
                    </button>
                  </div>
                </label>

                <div style={{ marginTop: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <strong>Campaign Images ({(campaignEditor.gallery || []).length})</strong>
                    <button
                      type="button"
                      className="cms-secondary"
                      onClick={() =>
                        setMediaPickerConfig({
                          isOpen: true,
                          title: "Add Campaign Image",
                          currentValue: "",
                          onSelect: (url: string) =>
                            setCampaignEditor((prev) =>
                              prev ? { ...prev, gallery: [...(prev.gallery || []), url] } : prev
                            ),
                        })
                      }
                    >
                      <Plus size={16} /> Add Image
                    </button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
                    {(campaignEditor.gallery || []).map((img, idx) => (
                      <div key={`${img}-${idx}`} style={{ position: "relative", border: "1px solid #e5e5e5", borderRadius: 8, overflow: "hidden", background: "#fafafa" }}>
                        <img src={img} alt="" style={{ width: "100%", height: 90, objectFit: "cover", display: "block" }} />
                        <button
                          type="button"
                          className="cms-danger"
                          style={{ width: "100%", padding: "4px 6px", fontSize: 12, borderRadius: 0 }}
                          onClick={() =>
                            setCampaignEditor({
                              ...campaignEditor,
                              gallery: (campaignEditor.gallery || []).filter((_, i) => i !== idx),
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cms-actions" style={{ marginTop: 24 }}>
                  <button type="submit" disabled={busy}>
                    {busy ? "Saving..." : "Save Campaign"}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="cms-list">
              {campaigns.map((c) => (
                <div key={c.slug} className="cms-row">
                  <div>
                    <strong>{c.title}</strong>
                    <small>/{c.slug}/ · {(c.gallery || []).length} image(s)</small>
                  </div>
                  <span className="cms-badge">Campaign</span>
                  <button
                    type="button"
                    className="cms-secondary"
                    onClick={() => setCampaignEditor({ ...c })}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="cms-danger"
                    disabled={busy}
                    onClick={async () => {
                      if (!confirm(`Delete campaign "${c.title}"?`)) return;
                      setBusy(true);
                      try {
                        await api("campaigns", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ action: "delete", slug: c.slug }),
                        });
                        setNotice("Campaign deleted.");
                        await load();
                      } catch (err) {
                        setNotice((err as Error).message);
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    Delete
                  </button>
                  <a href={`/${c.slug}/`} target="_blank" rel="noreferrer">
                    View live ↗
                  </a>
                </div>
              ))}
              {!campaigns.length && <p>No campaigns yet. Click &ldquo;New campaign&rdquo; to add one.</p>}
            </div>
          )
        )}

        {/* SERVICES TAB */}
        {tab === "services" && (
          serviceEditor ? (
            <form className="cms-editor cms-service-editor" onSubmit={saveService}>
              <button
                type="button"
                className="cms-secondary"
                onClick={() => setServiceEditor(null)}
              >
                <ArrowLeft size={16} /> All services
              </button>

              <div className="cms-service-fields">
                <div className="cms-service-field-pair">
                  <label>
                    Number
                    <input
                      required
                      maxLength={4}
                      placeholder="01"
                      value={serviceEditor.number}
                      onChange={(e) => setServiceEditor({ ...serviceEditor, number: e.target.value })}
                    />
                  </label>
                  <label>
                    Title
                    <input
                      required
                      maxLength={120}
                      placeholder="e.g. Social Media Management"
                      value={serviceEditor.title}
                      onChange={(e) => setServiceEditor({ ...serviceEditor, title: e.target.value })}
                    />
                  </label>
                </div>

                <label>
                  Page Link
                  <input
                    required
                    placeholder="/service/social-media-management/"
                    value={serviceEditor.link}
                    onChange={(e) => setServiceEditor({ ...serviceEditor, link: e.target.value })}
                  />
                </label>

                <label>
                  Description
                  <textarea
                    required
                    rows={4}
                    value={serviceEditor.description}
                    onChange={(e) => setServiceEditor({ ...serviceEditor, description: e.target.value })}
                  />
                </label>

                <div className="cms-actions cms-service-actions">
                  <button type="submit" disabled={busy}>
                    {busy ? "Saving..." : "Save Service"}
                  </button>
                  {serviceEditor.id && (
                    <button
                      type="button"
                      className="cms-danger"
                      onClick={() => deleteService(serviceEditor.id)}
                      disabled={busy}
                    >
                      Delete Service
                    </button>
                  )}
                </div>
              </div>
            </form>
          ) : (
            <section aria-label="Service directory">
              <div className="cms-service-toolbar">
                <label className="cms-service-search">
                  <span className="sr-only">Search services</span>
                  <Search size={17} aria-hidden="true" />
                  <input type="search" placeholder="Search services" value={search} onChange={event => setSearch(event.target.value)} />
                </label>
                <p role="status">{filteredServices.length} {filteredServices.length === 1 ? "service" : "services"}</p>
              </div>
              {filteredServices.length ? (
                <ul className="cms-service-grid">
                  {filteredServices.map(svc => (
                    <li key={svc.id} className="cms-service-card">
                      <span className="cms-service-number">{svc.number}</span>
                      <h2>{svc.title}</h2>
                      <p>{svc.description}</p>
                      <span className="cms-service-path">{svc.link}</span>
                      <div className="cms-actions cms-service-actions">
                        <button type="button" className="cms-secondary" aria-label={`Edit ${svc.title}`} onClick={() => setServiceEditor(svc)}>
                          <Pencil size={15} aria-hidden="true" /> Edit
                        </button>
                        <button type="button" className="cms-danger" aria-label={`Delete ${svc.title}`} disabled={busy} onClick={() => deleteService(svc.id)}>
                          <Trash2 size={15} aria-hidden="true" /> Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="cms-empty">
                  <p>{serviceQuery ? "No services match your search." : "No services yet. Use New service to add one."}</p>
                  {serviceQuery && <button type="button" className="cms-secondary" onClick={() => setSearch("")}>Clear search</button>}
                </div>
              )}
            </section>
          )
        )}

        {/* TESTIMONIALS TAB */}
        {tab === "testimonials" && (
          testimonialEditor ? (
            <form className="cms-editor" onSubmit={saveTestimonial} style={{ maxWidth: 680 }}>
              <button
                type="button"
                className="cms-secondary"
                onClick={() => setTestimonialEditor(null)}
              >
                <ArrowLeft size={16} /> All client stories
              </button>

              <div style={{ marginTop: 24 }}>
                <label>
                  Review Title or Client Quote
                  <input
                    required
                    maxLength={120}
                    placeholder="e.g. Amana Toyota – Digital Campaign Success"
                    value={testimonialEditor.title}
                    onChange={(e) => setTestimonialEditor({ ...testimonialEditor, title: e.target.value })}
                  />
                  <small>Displayed as the headline on the homepage video carousel.</small>
                </label>

                <label>
                  Upload video
                  <input type="file" accept=".mp4,video/mp4" disabled={busy} onChange={event => {
                    const file = event.currentTarget.files?.[0];
                    event.currentTarget.value = "";
                    if (file) void uploadTestimonialVideo(file);
                  }} />
                  <small>MP4, up to 100 MB. The video link fills in after upload.</small>
                </label>

                <label>
                  Video URL or Path
                  <input
                    required
                    placeholder="e.g. /videos/AK%20Testimonial%20Creatox%20video.mp4"
                    value={testimonialEditor.videoUrl}
                    onChange={(e) => setTestimonialEditor({ ...testimonialEditor, videoUrl: e.target.value })}
                  />
                  <small>Use a local file path (e.g. /videos/your-video.mp4) or an online video link.</small>
                </label>

                {testimonialEditor.videoUrl && (
                  <div style={{ marginBottom: 24, borderRadius: 10, overflow: "hidden", background: "#000" }}>
                    <video
                      key={testimonialEditor.videoUrl}
                      src={testimonialEditor.videoUrl}
                      controls
                      preload="metadata"
                      playsInline
                      style={{ width: "100%", maxHeight: 320, display: "block" }}
                    />
                  </div>
                )}

                <button disabled={busy}>
                  {busy ? "Saving…" : "Save review"}
                </button>
              </div>
            </form>
          ) : (
            <>
              <input
                className="cms-search"
                placeholder="Search client stories by title…"
                aria-label="Search client stories"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="cms-row-header">
                <span>Client story</span>
                <span>Type</span>
                <span>Action</span>
                <span>Remove</span>
              </div>
              {testimonials
                .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
                .map((t) => (
                  <div className="cms-row" key={t.id}>
                    <div>
                      <strong>{t.title}</strong>
                      <small>{t.videoUrl}</small>
                    </div>
                    <span className="cms-badge">Video Story</span>
                    <button
                      className="cms-secondary"
                      onClick={() => setTestimonialEditor({ ...t })}
                    >
                      Edit review
                    </button>
                    <button
                      className="cms-secondary"
                      style={{ color: "#dc0208", borderColor: "#fcdede" }}
                      onClick={() => deleteTestimonial(t.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              {!testimonials.length && (
                <p className="cms-empty">No client stories found. Click &quot;New story&quot; above to add one.</p>
              )}
            </>
          )
        )}

        {/* LOGOS TAB */}
        {tab === "logos" && (
          logoEditor ? (
            <form className="cms-editor" onSubmit={saveLogo} style={{ maxWidth: 640 }}>
              <button
                type="button"
                className="cms-secondary"
                onClick={() => setLogoEditor(null)}
              >
                <ArrowLeft size={16} /> All logos
              </button>

              <div style={{ marginTop: 24 }}>
                <label>
                  Client / Brand Name
                  <input
                    required
                    maxLength={100}
                    placeholder="e.g. Veekay Trading"
                    value={logoEditor.name}
                    onChange={(e) => setLogoEditor({ ...logoEditor, name: e.target.value })}
                  />
                  <small>Company or partner name (used for SEO & alt tags).</small>
                </label>

                <label>
                  Logo Image Filename or Path
                  <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                    <input
                      required
                      placeholder="e.g. client-logo-veekay-trading.png or /images/..."
                      value={logoEditor.file}
                      onChange={(e) => setLogoEditor({ ...logoEditor, file: e.target.value })}
                      style={{ flex: 1 }}
                    />
                    <button
                      type="button"
                      className="cms-secondary"
                      onClick={() =>
                        openMediaPicker("Choose Client Logo", logoEditor.file, (url) => {
                          const clean = url.startsWith("/images/") ? url.slice("/images/".length) : url;
                          setLogoEditor({ ...logoEditor, file: clean });
                        })
                      }
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 12, padding: "6px 10px" }}
                    >
                      <ImageIcon size={14} /> Browse Library
                    </button>
                  </div>
                  <small>Pick visually from the library or type a filename inside /public/images/.</small>
                </label>

                {logoEditor.file && (
                  <div style={{ marginBottom: 24 }}>
                    <small style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Logo Preview:</small>
                    <div style={{ display: "flex", gap: 16 }}>
                      <div style={{ background: "#111", padding: 20, borderRadius: 8, textAlign: "center", flex: 1 }}>
                        <small style={{ color: "#888", display: "block", marginBottom: 8 }}>On Dark Background</small>
                        <img
                          src={logoEditor.file.startsWith("/") ? logoEditor.file : `/images/${logoEditor.file}`}
                          alt="Dark preview"
                          style={{ maxHeight: 60, maxWidth: "100%", objectFit: "contain", margin: "0 auto" }}
                        />
                      </div>
                      <div style={{ background: "#eee", padding: 20, borderRadius: 8, textAlign: "center", flex: 1 }}>
                        <small style={{ color: "#666", display: "block", marginBottom: 8 }}>On Light Background</small>
                        <img
                          src={logoEditor.file.startsWith("/") ? logoEditor.file : `/images/${logoEditor.file}`}
                          alt="Light preview"
                          style={{ maxHeight: 60, maxWidth: "100%", objectFit: "contain", margin: "0 auto" }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <label>
                  Optional Case Study Link
                  <input
                    placeholder="e.g. /portfolio/veekay/ or https://..."
                    value={logoEditor.href || ""}
                    onChange={(e) => setLogoEditor({ ...logoEditor, href: e.target.value })}
                  />
                  <small>Links directly to project page or client site.</small>
                </label>

                <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={logoEditor.active !== false}
                    onChange={(e) => setLogoEditor({ ...logoEditor, active: e.target.checked })}
                    style={{ width: "auto" }}
                  />
                  Active (show in homepage 3D marquee)
                </label>

                <button disabled={busy} style={{ marginTop: 12 }}>
                  {busy ? "Saving…" : "Save logo"}
                </button>
              </div>
            </form>
          ) : (
            <>
              <input
                className="cms-search"
                placeholder="Search partner logos by brand name…"
                aria-label="Search logos"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="cms-row-header">
                <span>Partner Logo</span>
                <span>Status</span>
                <span>Action</span>
                <span>Remove</span>
              </div>
              {logos
                .filter((l) => l.name.toLowerCase().includes(search.toLowerCase()))
                .map((l) => {
                  const imgSrc = l.file.startsWith("/") ? l.file : `/images/${l.file}`;
                  return (
                    <div className="cms-row" key={l.id}>
                      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{ width: 64, height: 44, background: "#111", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", padding: 6, flexShrink: 0 }}>
                          <img
                            src={imgSrc}
                            alt={l.name}
                            style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
                          />
                        </div>
                        <div>
                          <strong>{l.name}</strong>
                          <small>{l.href || "No link assigned"}</small>
                        </div>
                      </div>
                      <span className="cms-badge" style={{ background: l.active !== false ? "#e8f5e9" : "#f5f5f5", color: l.active !== false ? "#2e7d32" : "#888" }}>
                        {l.active !== false ? "Active" : "Hidden"}
                      </span>
                      <button
                        className="cms-secondary"
                        onClick={() => setLogoEditor({ ...l })}
                      >
                        Edit logo
                      </button>
                      <button
                        className="cms-secondary"
                        style={{ color: "#dc0208", borderColor: "#fcdede" }}
                        onClick={() => deleteLogo(l.id)}
                      >
                        Delete
                      </button>
                    </div>
                  );
                })}
              {!logos.length && (
                <p className="cms-empty">No logos found. Click &quot;New logo&quot; above to add one.</p>
              )}
            </>
          )
        )}

        {/* TEAM MEMBERS TAB */}
        {tab === "team" && (
          teamEditor ? (
            <form className="cms-editor" onSubmit={saveTeamMember}>
              <button
                type="button"
                className="cms-secondary"
                onClick={() => setTeamEditor(null)}
              >
                <ArrowLeft size={16} /> All team members
              </button>

              <div className="cms-editor-grid">
                <div style={{ display: "grid", gap: 24, alignSelf: "start" }}>
                  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "24px 28px" }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Public Profile (Displayed on /our-team/)</h3>
                    <p style={{ fontSize: 12, color: "#777", marginTop: 0, marginBottom: 20 }}>
                      Visible to website visitors in the Creatox team directory.
                    </p>
                    <label>
                      Full Name
                      <input
                        required
                        maxLength={100}
                        placeholder="e.g. Sreya Mithun"
                        value={teamEditor.name}
                        onChange={(e) => setTeamEditor({ ...teamEditor, name: e.target.value })}
                      />
                    </label>

                    <div className="cms-field-pair">
                      <label>
                        Role / Designation
                        <input
                          maxLength={100}
                          placeholder="e.g. Senior UI/UX Designer"
                          value={teamEditor.role}
                          onChange={(e) => setTeamEditor({ ...teamEditor, role: e.target.value })}
                        />
                        <small>Update anytime for promotions.</small>
                      </label>

                      <label>
                        Department
                        <select
                          value={teamEditor.department || "Design"}
                          onChange={(e) => setTeamEditor({ ...teamEditor, department: e.target.value })}
                        >
                          <option value="Leadership">Leadership</option>
                          <option value="Design">Design</option>
                          <option value="Development">Development</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Productions">Productions</option>
                          <option value="Operations">Operations</option>
                        </select>
                      </label>
                    </div>

                    <div className="cms-field-pair">
                      <label style={{ marginBottom: 0 }}>
                        LinkedIn URL (Optional)
                        <input
                          placeholder="https://linkedin.com/in/..."
                          value={teamEditor.linkedin || ""}
                          onChange={(e) => setTeamEditor({ ...teamEditor, linkedin: e.target.value })}
                        />
                      </label>
                      <label style={{ marginBottom: 0 }}>
                        Portfolio / Website (Optional)
                        <input
                          placeholder="https://behance.net/..."
                          value={teamEditor.website || ""}
                          onChange={(e) => setTeamEditor({ ...teamEditor, website: e.target.value })}
                        />
                      </label>
                    </div>
                  </div>

                  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "24px 28px" }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Internal Onboarding Record (Private)</h3>
                    <p style={{ fontSize: 12, color: "#777", marginTop: 0, marginBottom: 20 }}>
                      Stored only for admin reference — never shown publicly on the website.
                    </p>
                    <div className="cms-field-pair">
                      <label>
                        Work Email
                        <input
                          type="email"
                          placeholder="name@creatoxdesigns.com"
                          value={teamEditor.email || ""}
                          onChange={(e) => setTeamEditor({ ...teamEditor, email: e.target.value })}
                        />
                      </label>
                      <label>
                        Phone / WhatsApp
                        <input
                          placeholder="+91 98xxx xxxxx"
                          value={teamEditor.phone || ""}
                          onChange={(e) => setTeamEditor({ ...teamEditor, phone: e.target.value })}
                        />
                      </label>
                      <label style={{ marginBottom: 0 }}>
                        Joining Date
                        <input
                          type="date"
                          value={teamEditor.joinedDate || ""}
                          onChange={(e) => setTeamEditor({ ...teamEditor, joinedDate: e.target.value })}
                        />
                      </label>
                      <label style={{ marginBottom: 0 }}>
                        Employment Type
                        <select
                          value={teamEditor.employmentType || "Full-Time"}
                          onChange={(e) => setTeamEditor({ ...teamEditor, employmentType: e.target.value })}
                        >
                          <option value="Full-Time">Full-Time</option>
                          <option value="Intern">Intern</option>
                          <option value="Freelance">Freelance / Contract</option>
                          <option value="Part-Time">Part-Time</option>
                        </select>
                      </label>
                    </div>
                  </div>
                </div>

                <aside>
                  <div
                    style={{
                      background: "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,.22), transparent 72%), #080608",
                      borderRadius: 14,
                      padding: 20,
                      textAlign: "center",
                      marginBottom: 20,
                      color: "#fff"
                    }}
                  >
                    <div style={{ width: "100%", aspectRatio: "1", maxWidth: 180, margin: "0 auto 14px", borderRadius: 12, overflow: "hidden", background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {teamEditor.image ? (
                        <img
                          src={teamEditor.image}
                          alt={teamEditor.name || "Team portrait preview"}
                          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center bottom" }}
                        />
                      ) : (
                        <span style={{ fontSize: 32, fontWeight: 700, color: "#666" }}>
                          {(teamEditor.name || "?").slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <strong style={{ display: "block", fontSize: 15, color: "#fff" }}>{teamEditor.name || "Employee Name"}</strong>
                    <small style={{ color: "#a1a1aa", fontSize: 12 }}>{teamEditor.role || "Designation"}</small>
                  </div>

                  <label className="cms-upload" style={{ width: "100%", marginTop: 0 }}>
                    <Upload size={18} /> {busy ? "Uploading…" : "Upload portrait photo"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      disabled={busy}
                      onChange={(e) => {
                        void uploadTeamPortrait(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>

                  <label>
                    Portrait Image URL
                    <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                      <input
                        placeholder="/images/team/member.png"
                        value={teamEditor.image}
                        onChange={(e) => setTeamEditor({ ...teamEditor, image: e.target.value })}
                        style={{ flex: 1 }}
                      />
                      <button
                        type="button"
                        className="cms-secondary"
                        onClick={() =>
                          openMediaPicker("Choose Team Member Portrait", teamEditor.image, (url) =>
                            setTeamEditor({ ...teamEditor, image: url })
                          )
                        }
                        style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 12, padding: "6px 10px" }}
                      >
                        <ImageIcon size={14} /> Library
                      </button>
                    </div>
                    <small>Recommended: square transparent PNG (450×450).</small>
                  </label>

                  <label>
                    Display Order
                    <input
                      type="number"
                      min={1}
                      value={teamEditor.order}
                      onChange={(e) => setTeamEditor({ ...teamEditor, order: Number(e.target.value) || 1 })}
                    />
                  </label>

                  <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={teamEditor.active !== false}
                      onChange={(e) => setTeamEditor({ ...teamEditor, active: e.target.checked })}
                      style={{ width: "auto" }}
                    />
                    Active (show on /our-team/)
                  </label>

                  <button disabled={busy} style={{ width: "100%" }}>
                    {busy ? "Saving…" : teamEditor.id ? "Save changes" : "Onboard team member"}
                  </button>
                </aside>
              </div>
            </form>
          ) : (
            <>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 12, flex: 1, minWidth: 0, maxWidth: 640 }}>
                  <input
                    className="cms-search"
                    style={{ marginBottom: 0, flex: 1 }}
                    placeholder="Search employees by name or role…"
                    aria-label="Search team members"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <select
                    aria-label="Filter by department"
                    style={{ width: 170 }}
                    value={teamDeptFilter}
                    onChange={(e) => setTeamDeptFilter(e.target.value)}
                  >
                    <option value="All">All departments</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Design">Design</option>
                    <option value="Development">Development</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Productions">Productions</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
                <a
                  href="/our-team/"
                  target="_blank"
                  rel="noreferrer"
                  className="cms-secondary"
                  style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 7, fontSize: 13, textDecoration: "none" }}
                >
                  <ExternalLink size={15} /> View /our-team/
                </a>
              </div>

              <div className="cms-row-header">
                <span>Team Member</span>
                <span>Status</span>
                <span>Action</span>
                <span>Remove</span>
              </div>
              {team
                .filter((m) => {
                  const matchesDept = teamDeptFilter === "All" || (m.department || "") === teamDeptFilter;
                  const q = search.toLowerCase();
                  const matchesQuery = !q || m.name.toLowerCase().includes(q) || (m.role || "").toLowerCase().includes(q) || (m.department || "").toLowerCase().includes(q);
                  return matchesDept && matchesQuery;
                })
                .map((m, idx) => {
                  const canReorder = teamDeptFilter === "All" && !search.trim();
                  return (
                    <div className="cms-row" key={m.id}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        {canReorder && (
                          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <button
                              type="button"
                              className="cms-secondary"
                              title="Move up"
                              disabled={idx === 0}
                              onClick={() => void moveTeamMember(idx, -1)}
                              style={{ padding: 2, minHeight: 18, width: 22, opacity: idx === 0 ? 0.3 : 1 }}
                            >
                              <ArrowUp size={12} />
                            </button>
                            <button
                              type="button"
                              className="cms-secondary"
                              title="Move down"
                              disabled={idx === team.length - 1}
                              onClick={() => void moveTeamMember(idx, 1)}
                              style={{ padding: 2, minHeight: 18, width: 22, opacity: idx === team.length - 1 ? 0.3 : 1 }}
                            >
                              <ArrowDown size={12} />
                            </button>
                          </div>
                        )}
                        <div style={{ width: 46, height: 46, background: "#080608", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0, border: "1px solid #222" }}>
                          {m.image ? (
                            <img
                              src={m.image}
                              alt={m.name}
                              style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center bottom" }}
                            />
                          ) : (
                            <span style={{ color: "#888", fontSize: 13, fontWeight: 700 }}>{m.name.slice(0, 2).toUpperCase()}</span>
                          )}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <strong>{m.name}</strong>
                          <small>
                            {m.role || "No designation set"} · {m.department || "General"}
                            {m.employmentType ? ` · ${m.employmentType}` : ""}
                          </small>
                        </div>
                      </div>
                      <span
                        className="cms-badge"
                        style={{
                          background: m.active !== false ? "#e8f5e9" : "#f5f5f5",
                          color: m.active !== false ? "#2e7d32" : "#888"
                        }}
                      >
                        {m.active !== false ? "Active" : "Hidden"}
                      </span>
                      <button
                        className="cms-secondary"
                        onClick={() => setTeamEditor({ ...m })}
                      >
                        Edit member
                      </button>
                      <button
                        className="cms-secondary"
                        style={{ color: "#dc0208", borderColor: "#fcdede" }}
                        onClick={() => void deleteTeamMember(m.id, m.name)}
                      >
                        Delete
                      </button>
                    </div>
                  );
                })}
              {!team.length && (
                <p className="cms-empty">No team members yet. Click &quot;Onboard member&quot; above to add someone.</p>
              )}
            </>
          )
        )}

        {/* STUDIO SETTINGS TAB */}
        {tab === "studio" && studio && (
          <form className="cms-studio-form" onSubmit={saveStudio} style={{ maxWidth: 940 }}>
            <div style={{ display: "grid", gap: 24 }}>

              {/* Card 1: Official Contact Numbers */}
              <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "28px 32px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111", marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                  📞 Studio Phone & Email Channels
                </h3>
                <p style={{ fontSize: 13, color: "#777", marginBottom: 20 }}>
                  These numbers and email are displayed in the Navbar, Footer, Mobile Sticky Bar, and Contact page.
                </p>
                <div className="cms-field-pair">
                  <label>
                    Primary Phone Number
                    <input
                      required
                      value={studio.phone1}
                      onChange={(e) => setStudio({ ...studio, phone1: e.target.value })}
                    />
                    <small>Default top navbar & footer call link.</small>
                  </label>
                  <label>
                    Secondary / Support Phone
                    <input
                      value={studio.phone2}
                      onChange={(e) => setStudio({ ...studio, phone2: e.target.value })}
                    />
                    <small>Alternate agency support line.</small>
                  </label>
                  <label>
                    WhatsApp Business Number
                    <input
                      value={studio.whatsapp || studio.phone1}
                      onChange={(e) => setStudio({ ...studio, whatsapp: e.target.value })}
                    />
                    <small>Used for direct one-tap WhatsApp chat buttons.</small>
                  </label>
                  <label>
                    Official Agency Email
                    <input
                      required
                      type="email"
                      value={studio.email}
                      onChange={(e) => setStudio({ ...studio, email: e.target.value })}
                    />
                    <small>Where client inquiries & footer email point to.</small>
                  </label>
                </div>
              </div>

              {/* Card 2: Physical Studio Location & Office Hours */}
              <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "28px 32px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111", marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                  📍 Physical Studio Address & Hours
                </h3>
                <p style={{ fontSize: 13, color: "#777", marginBottom: 20 }}>
                  Controls the studio location card, Google Maps directions, and visitor office hours.
                </p>
                <div style={{ display: "grid", gap: 20 }}>
                  <label>
                    Full Studio Address
                    <input
                      required
                      value={studio.address}
                      onChange={(e) => setStudio({ ...studio, address: e.target.value })}
                    />
                    <small>Full street address for footer and Google Maps directions link.</small>
                  </label>
                  <div className="cms-field-pair">
                    <label>
                      Short City / Region Badge
                      <input
                        required
                        value={studio.addressShort}
                        onChange={(e) => setStudio({ ...studio, addressShort: e.target.value })}
                      />
                      <small>e.g. &quot;Kannur, Kerala&quot; or &quot;Kannur · Dubai&quot;</small>
                    </label>
                    <label>
                      Studio Working Hours
                      <input
                        required
                        value={studio.hours || "Monday–Saturday: 9:30 AM–6:00 PM IST"}
                        onChange={(e) => setStudio({ ...studio, hours: e.target.value })}
                      />
                      <small>Displayed on the contact page directory.</small>
                    </label>
                  </div>
                </div>
              </div>

              {/* Card 3: Social Media Profiles */}
              <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "28px 32px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111", marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                  🌐 Social Media Channels
                </h3>
                <p style={{ fontSize: 13, color: "#777", marginBottom: 20 }}>
                  Links that open when visitors click the social icons in the footer.
                </p>
                <div className="cms-field-pair">
                  <label>
                    Instagram Profile URL
                    <input
                      value={studio.socialLinks.instagram}
                      onChange={(e) => setStudio({ ...studio, socialLinks: { ...studio.socialLinks, instagram: e.target.value } })}
                    />
                  </label>
                  <label>
                    LinkedIn Profile URL
                    <input
                      value={studio.socialLinks.linkedin}
                      onChange={(e) => setStudio({ ...studio, socialLinks: { ...studio.socialLinks, linkedin: e.target.value } })}
                    />
                  </label>
                  <label>
                    Behance Portfolio URL
                    <input
                      value={studio.socialLinks.behance}
                      onChange={(e) => setStudio({ ...studio, socialLinks: { ...studio.socialLinks, behance: e.target.value } })}
                    />
                  </label>
                  <label>
                    YouTube Channel URL
                    <input
                      value={studio.socialLinks.youtube}
                      onChange={(e) => setStudio({ ...studio, socialLinks: { ...studio.socialLinks, youtube: e.target.value } })}
                    />
                  </label>
                  <label>
                    Facebook Page URL
                    <input
                      value={studio.socialLinks.facebook}
                      onChange={(e) => setStudio({ ...studio, socialLinks: { ...studio.socialLinks, facebook: e.target.value } })}
                    />
                  </label>
                  <label>
                    Pinterest Profile URL
                    <input
                      value={studio.socialLinks.pinterest}
                      onChange={(e) => setStudio({ ...studio, socialLinks: { ...studio.socialLinks, pinterest: e.target.value } })}
                    />
                  </label>
                </div>
              </div>

              {/* Save Button */}
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button disabled={busy} style={{ minWidth: 220 }}>
                  {busy ? "Saving settings…" : "Save studio settings"}
                </button>
              </div>

            </div>
          </form>
        )}

        {/* POSTS TAB */}
        {tab === "posts" && (
          editor ? (
            <form className="cms-editor" onSubmit={savePost}>
              <button
                type="button"
                className="cms-secondary"
                onClick={() => {
                  if (confirm("Leave the editor? Unsaved changes will be lost.")) {
                    setEditor(null);
                  }
                }}
              >
                <ArrowLeft size={16} /> All articles
              </button>
              <div className="cms-editor-grid">
                <div>
                  <label>
                    Article title
                    <input
                      required
                      maxLength={200}
                      value={editor.title}
                      onChange={(e) =>
                        setEditor({
                          ...editor,
                          title: e.target.value,
                          slug: editor.id
                            ? editor.slug
                            : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
                        })
                      }
                    />
                  </label>
                  <label>
                    Short introduction
                    <textarea
                      maxLength={500}
                      rows={3}
                      value={editor.excerpt}
                      onChange={(e) => setEditor({ ...editor, excerpt: e.target.value })}
                    />
                  </label>
                  <label>
                    Article content
                    <textarea
                      required
                      rows={18}
                      value={editor.body}
                      onChange={(e) => setEditor({ ...editor, body: e.target.value })}
                    />
                    <small>Write in paragraphs. Text is displayed safely without HTML.</small>
                  </label>
                </div>
                <aside>
                  <label>
                    URL slug
                    <input
                      required
                      pattern="[a-z0-9]+(-[a-z0-9]+)*"
                      value={editor.slug}
                      onChange={(e) => setEditor({ ...editor, slug: e.target.value })}
                    />
                  </label>
                  <ArticleCategory key={editor.id || "new"} value={editor.category} existing={posts.map(post => post.category)} onChange={category => setEditor({ ...editor, category })} />
                  <label>
                    Visibility
                    <select
                      value={editor.status}
                      onChange={(e) => setEditor({ ...editor, status: e.target.value as Post["status"] })}
                    >
                      <option value="draft">Draft — only you can see it</option>
                      <option value="published">Published — visible on website</option>
                    </select>
                  </label>
                  <label>
                    Cover image URL
                    <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                      <input
                        value={editor.image}
                        onChange={(e) => setEditor({ ...editor, image: e.target.value })}
                        style={{ flex: 1 }}
                      />
                      <button
                        type="button"
                        className="cms-secondary"
                        onClick={() =>
                          openMediaPicker("Choose Article Cover Image", editor.image, (url) =>
                            setEditor({ ...editor, image: url })
                          )
                        }
                        style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 12, padding: "6px 10px" }}
                      >
                        <ImageIcon size={14} /> Library
                      </button>
                    </div>
                  </label>
                  {uploadField}
                  {editor.image && <img className="cms-cover" src={editor.image} alt="Article cover preview" />}
                  <button disabled={busy}>{busy ? "Saving…" : editor.status === "published" ? "Publish article" : "Save draft"}</button>
                </aside>
              </div>
            </form>
          ) : (
            <>
              {/* Blog Page Hero Background Manager Card */}
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2ded7",
                  borderRadius: 14,
                  padding: "18px 22px",
                  marginBottom: 22,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
                  <div
                    style={{
                      width: 100,
                      height: 58,
                      borderRadius: 8,
                      overflow: "hidden",
                      border: "1px solid #ddd",
                      background: "#080608",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={blogHeroUrl}
                      alt="Blog Hero Banner"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: "#dc0208",
                          textTransform: "uppercase",
                        }}
                      >
                        MAIN BLOG PAGE HERO
                      </span>
                      <span style={{ fontSize: 11, color: "#888" }}>• Live Background</span>
                    </div>
                    <h3 style={{ margin: "2px 0 2px", fontSize: 15, fontWeight: 600, color: "#111" }}>
                      Blog Hero Background Artwork
                    </h3>
                    <p style={{ margin: 0, fontSize: 12, color: "#666" }}>
                      Appears on <code>/blog/</code> behind &quot;Ideas worth sharing.&quot;
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="cms-secondary"
                    onClick={() => {
                      openMediaPicker("Select Blog Hero Image", blogHeroUrl, (url) => {
                        void updateBlogHero(url);
                      });
                    }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}
                  >
                    <ImageIcon size={15} /> Change hero image
                  </button>
                  {blogHeroUrl !== "/images/creatox-blog-hero-tunnel.webp" && (
                    <button
                      type="button"
                      className="cms-secondary"
                      onClick={() => void resetBlogHero()}
                      style={{ color: "#666", fontSize: 13 }}
                      title="Reset to default 3D tunnel image"
                    >
                      <RotateCcw size={14} /> Reset
                    </button>
                  )}
                  <a
                    href="/blog/"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12.5,
                      color: "#dc0208",
                      fontWeight: 600,
                      marginLeft: 6,
                      textDecoration: "none",
                    }}
                  >
                    View live blog ↗
                  </a>
                </div>
              </div>

              <input
                className="cms-search"
                placeholder="Search articles…"
                aria-label="Search articles"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="cms-row-header">
                <span>Article</span>
                <span>Status</span>
                <span>Action</span>
                <span>Live Link</span>
              </div>
              {posts
                .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
                .map((p) => (
                  <div className="cms-row" key={p.id}>
                    <div>
                      <strong>{p.title}</strong>
                      <small>/blog/{p.slug}</small>
                    </div>
                    <span className="cms-badge">{p.status}</span>
                    <button className="cms-secondary" onClick={() => setEditor({ ...p })}>
                      Edit article
                    </button>
                    <button
                      type="button"
                      className="cms-danger"
                      onClick={() => deletePost(p.slug, p.title)}
                      disabled={busy}
                    >
                      Delete
                    </button>
                    {p.status === "published" ? (
                      <a href={`/blog/${p.slug}/`} target="_blank" rel="noreferrer">
                        View ↗
                      </a>
                    ) : (
                      <span />
                    )}
                  </div>
                ))}
            </>
          )
        )}

        {/* PAGES TAB */}
        {tab === "pages" && <PageEditor media={media} />}

        {/* MEDIA TAB */}
        {tab === "media" && <WebsiteImages media={media} onRefreshMedia={load} />}

        {/* LEADS TAB */}
        {tab === "leads" && (
          <>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "18px", flexWrap: "wrap" }}>
              <input
                className="cms-search"
                style={{ flex: 1, minWidth: 0, marginBottom: 0 }}
                placeholder="Search enquiries by name or email…"
                aria-label="Search enquiries"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                type="button"
                onClick={exportLeadsToCsv}
                disabled={!leads.length}
                title={leads.length ? "Download all client contact inquiries as a CSV spreadsheet" : "No enquiries to export"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 18px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  background: "#16a34a",
                  borderColor: "#15803d",
                  color: "#ffffff",
                  borderRadius: "8px",
                  cursor: leads.length ? "pointer" : "not-allowed"
                }}
              >
                <Download size={18} /> Export Leads to CSV ({leads.length})
              </button>
            </div>
            {leads
              .filter((l) => `${l.name} ${l.email}`.toLowerCase().includes(search.toLowerCase()))
              .map((l) => (
                <article className="cms-lead" key={l.id}>
                  <div className="cms-row">
                    <div>
                      <h2>{l.name}</h2>
                      <small>{new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</small>
                    </div>
                    <select
                      aria-label={`Status for ${l.name}`}
                      value={l.status}
                      disabled={busy}
                      onChange={async (e) => {
                        setBusy(true);
                        try {
                          await api("leads", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: l.id, status: e.target.value })
                          });
                          await load();
                        } catch (error) {
                          setNotice((error as Error).message);
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                  <a href={`mailto:${l.email}`}>{l.email}</a> · <span>{l.phone}</span>
                  <p><strong>{l.service || "General enquiry"}</strong></p>
                  <p className="cms-message">{l.message}</p>
                  {l.has_cv && <a className="cms-reply" href={`/api/cms/leads/${encodeURIComponent(l.id)}/cv/`} download>Download CV (PDF)</a>}
                  <a className="cms-reply" href={`mailto:${l.email}`}>Reply by email ↗</a>
                </article>
              ))}
            {!leads.length && <p className="cms-empty">No enquiries yet. Submissions from the contact page will appear here.</p>}
          </>
        )}

        <MediaPickerModal
          isOpen={mediaPickerConfig.isOpen}
          title={mediaPickerConfig.title}
          currentValue={mediaPickerConfig.currentValue}
          onClose={() => setMediaPickerConfig((prev) => ({ ...prev, isOpen: false }))}
          onSelect={(url) => {
            mediaPickerConfig.onSelect(url);
          }}
        />
      </div>
    </div>
  );
}
