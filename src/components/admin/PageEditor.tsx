"use client";
import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Eye,
  EyeOff,
  Save,
  RotateCcw,
  Search,
  ExternalLink,
  Check,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import type { PageField, PageValues } from "@/components/cms/PageContent";
import type { Media } from "@/lib/cms/types";
import "./page-editor.css";

type Page = { path: string; title: string; group: string };

export function PageEditor({ media }: { media: Media[] }) {
  const [pages, setPages] = useState<Page[]>([]);
  const [path, setPath] = useState("/");
  const [fields, setFields] = useState<PageField[]>([]);
  const [content, setContent] = useState<PageValues>({});
  const [version, setVersion] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; type: "success" | "error" | "info" } | null>(null);
  const [query, setQuery] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const preview = useRef<HTMLIFrameElement>(null);

  // Load available pages list on mount
  useEffect(() => {
    fetch("/api/cms/pages/")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load page list.");
        if (Array.isArray(data)) setPages(data);
      })
      .catch((error) => {
        setNotice({ text: error.message, type: "error" });
      });
  }, []);

  // When active page changes, load its content
  useEffect(() => {
    let active = true;
    setReady(false);
    setFields([]);
    setQuery("");

    fetch(`/api/cms/pages/?path=${encodeURIComponent(path)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load page data.");
        if (active) {
          setContent(data.published || data.draft || {});
          setVersion(data.version || 1);
          setDirty(false);
          setReady(true);
        }
      })
      .catch((error) => {
        if (active) setNotice({ text: error.message, type: "error" });
      });

    return () => {
      active = false;
    };
  }, [path]);

  // Listen for fields emitted by the preview iframe
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (
        event.origin !== window.location.origin ||
        event.source !== preview.current?.contentWindow ||
        event.data?.type !== "creatox:fields"
      ) {
        return;
      }
      const receivedPath =
        event.data.path === "/"
          ? "/"
          : `/${String(event.data.path).split("/").filter(Boolean).join("/")}/`;
      if (receivedPath === path && Array.isArray(event.data.fields)) {
        setFields(event.data.fields);
      }
    };

    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [path]);

  // Transmit real-time text updates into the preview iframe
  useEffect(() => {
    if (ready) {
      preview.current?.contentWindow?.postMessage(
        { type: "creatox:preview", content },
        window.location.origin
      );
    }
  }, [content, ready]);

  // Save changes and publish immediately (Simple, 1-click)
  async function savePage() {
    setBusy(true);
    setNotice(null);

    try {
      const response = await fetch("/api/cms/pages/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, content, version, action: "publish" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || data.message || "Unable to save.");

      setVersion(data.version || version + 1);
      setDirty(false);
      setNotice({
        text: "Page updated successfully! Changes are now live on your website.",
        type: "success",
      });
    } catch (error) {
      setNotice({ text: (error as Error).message, type: "error" });
    } finally {
      setBusy(false);
    }
  }

  // Revert page to original code defaults
  async function revertPage() {
    if (!window.confirm("Revert all text on this page back to original website defaults?")) {
      return;
    }

    setBusy(true);
    setNotice(null);

    try {
      const response = await fetch("/api/cms/pages/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, content: {}, version, action: "publish" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to reset.");

      setContent({});
      setVersion(data.version || version + 1);
      setDirty(false);
      setNotice({
        text: "Page restored to original website defaults.",
        type: "info",
      });
    } catch (error) {
      setNotice({ text: (error as Error).message, type: "error" });
    } finally {
      setBusy(false);
    }
  }

  function update(field: PageField, value: string) {
    setContent((current) => ({
      ...current,
      [field.id]: { kind: field.kind, value },
    }));
    setDirty(true);
  }

  function choosePage(nextPath: string) {
    if (nextPath === path || busy) return;
    if (dirty && !window.confirm("You have unsaved changes on this page. Leave without saving?")) {
      return;
    }
    setPath(nextPath);
    setNotice(null);
  }

  // Filter out tiny punctuation/symbols so the editor is clean and human-friendly
  const meaningfulFields = fields.filter((f) => {
    const text = (f.original || "").trim();
    if (!text) return false;
    if (text === "[" || text === "]" || text === "/" || text === "·" || text === "↗" || text === "→") {
      return false;
    }
    return true;
  });

  // Group fields cleanly by Section
  const sectionsMap = new Map<string, PageField[]>();
  for (const field of meaningfulFields) {
    if (
      query &&
      !`${field.original} ${field.section} ${field.label}`.toLowerCase().includes(query.toLowerCase())
    ) {
      continue;
    }
    const sec = field.section || "General";
    if (!sectionsMap.has(sec)) sectionsMap.set(sec, []);
    sectionsMap.get(sec)!.push(field);
  }

  // Group pages for the dropdown
  const mainPages = pages.filter((p) => p.group === "Main pages");
  const servicePages = pages.filter((p) => p.group === "Services");
  const projectPages = pages.filter((p) => p.group === "Projects");
  const articlePages = pages.filter((p) => p.group === "Articles");

  return (
    <section className="cms-simple-editor">
      {/* ALWAYS ACTIVE BACKGROUND IFRAME TO GATHER REAL FIELDS SILENTLY */}
      <iframe
        ref={preview}
        key={path}
        src={`${path}?cms-preview=1`}
        title="Page loader"
        style={{
          display: showPreview ? "block" : "none",
          width: "100%",
          height: "650px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          marginBottom: "24px",
          background: "#000",
        }}
        onLoad={() => {
          preview.current?.contentWindow?.postMessage({ type: "creatox:collect" }, window.location.origin);
          preview.current?.contentWindow?.postMessage({ type: "creatox:preview", content }, window.location.origin);
        }}
      />

      {/* TOP HEADER CONTROL BAR */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e5e5e5",
          borderRadius: "14px",
          padding: "20px 24px",
          marginBottom: "24px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          {/* PAGE SELECTOR */}
          <div style={{ flex: "1 1 340px", minWidth: "260px" }}>
            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#555",
                marginBottom: "8px",
              }}
            >
              Choose Page to Edit
            </label>
            <select
              value={path}
              disabled={busy}
              onChange={(e) => choosePage(e.target.value)}
              style={{
                width: "100%",
                padding: "11px 14px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#181818",
                background: "#f9f9f9",
                border: "1px solid #d4d4d4",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {mainPages.length > 0 && (
                <optgroup label="Main Website Pages">
                  {mainPages.map((p) => (
                    <option key={p.path} value={p.path}>
                      {p.title} ({p.path})
                    </option>
                  ))}
                </optgroup>
              )}
              {servicePages.length > 0 && (
                <optgroup label="Services Pages">
                  {servicePages.map((p) => (
                    <option key={p.path} value={p.path}>
                      {p.title} ({p.path})
                    </option>
                  ))}
                </optgroup>
              )}
              {projectPages.length > 0 && (
                <optgroup label="Portfolio Case Studies">
                  {projectPages.map((p) => (
                    <option key={p.path} value={p.path}>
                      {p.title} ({p.path})
                    </option>
                  ))}
                </optgroup>
              )}
              {articlePages.length > 0 && (
                <optgroup label="Blog Stories">
                  {articlePages.map((p) => (
                    <option key={p.path} value={p.path}>
                      {p.title} ({p.path})
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>

          {/* ACTIONS */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {/* TOGGLE LIVE PREVIEW */}
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "10px 16px",
                fontSize: "13px",
                fontWeight: 600,
                background: showPreview ? "#f3f4f6" : "#ffffff",
                color: "#374151",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {showPreview ? <EyeOff size={15} /> : <Eye size={15} />}
              {showPreview ? "Hide Preview" : "Show Live Preview"}
            </button>

            {/* OPEN LIVE SITE IN NEW TAB */}
            <a
              href={path}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 14px",
                fontSize: "13px",
                fontWeight: 600,
                color: "#4b5563",
                textDecoration: "none",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                background: "#ffffff",
              }}
            >
              View on Website <ExternalLink size={13} />
            </a>

            {/* SAVE & PUBLISH LIVE BUTTON (1-CLICK) */}
            <button
              type="button"
              disabled={busy}
              onClick={savePage}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "11px 22px",
                fontSize: "13px",
                fontWeight: 700,
                background: "#16a34a",
                color: "#ffffff",
                border: "1px solid #15803d",
                borderRadius: "8px",
                cursor: busy ? "wait" : "pointer",
                boxShadow: "0 1px 3px rgba(22, 163, 74, 0.25)",
              }}
            >
              <Save size={16} /> {busy ? "Updating..." : "Save & Update Website"}
            </button>
          </div>
        </div>

        {/* FEEDBACK STATUS NOTICE */}
        {notice && (
          <div
            style={{
              marginTop: "16px",
              padding: "12px 16px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background:
                notice.type === "success"
                  ? "#f0fdf4"
                  : notice.type === "error"
                  ? "#fef2f2"
                  : "#eff6ff",
              color:
                notice.type === "success"
                  ? "#166534"
                  : notice.type === "error"
                  ? "#991b1b"
                  : "#1e40af",
              border: `1px solid ${
                notice.type === "success"
                  ? "#bbf7d0"
                  : notice.type === "error"
                  ? "#fecaca"
                  : "#bfdbfe"
              }`,
            }}
          >
            {notice.type === "success" ? <Check size={16} /> : <AlertCircle size={16} />}
            <span>{notice.text}</span>
          </div>
        )}
      </div>

      {/* SEARCH BAR & STATUS BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ position: "relative", minWidth: "260px", flex: "1 1 300px" }}>
          <Search
            size={15}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#9ca3af",
            }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search text on this page..."
            style={{
              width: "100%",
              padding: "10px 14px 10px 36px",
              fontSize: "13px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              background: "#ffffff",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {dirty && (
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#ea580c",
                background: "#fff7ed",
                padding: "4px 10px",
                borderRadius: "12px",
                border: "1px solid #ffedd5",
              }}
            >
              ● You have unsaved edits
            </span>
          )}

          <button
            type="button"
            onClick={revertPage}
            disabled={busy}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: 500,
              color: "#6b7280",
              background: "transparent",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            title="Reset all fields on this page back to original code defaults"
          >
            <RotateCcw size={13} /> Revert page to default
          </button>
        </div>
      </div>

      {/* CONTENT SECTIONS LIST */}
      {sectionsMap.size === 0 && (
        <div
          style={{
            background: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #e5e5e5",
            padding: "48px 24px",
            textAlign: "center",
            color: "#6b7280",
          }}
        >
          <Sparkles size={24} style={{ margin: "0 auto 12px", color: "#dc0208" }} />
          <p style={{ fontSize: "14px", fontWeight: 600, color: "#111827", margin: "0 0 6px" }}>
            Loading content for this page...
          </p>
          <p style={{ fontSize: "13px", margin: 0 }}>
            If text takes a few seconds to appear, click <strong>"Show Live Preview"</strong> above.
          </p>
        </div>
      )}

      {Array.from(sectionsMap.entries()).map(([sectionName, sectionFields]) => (
        <div
          key={sectionName}
          style={{
            background: "#ffffff",
            border: "1px solid #e5e5e5",
            borderRadius: "14px",
            padding: "24px",
            marginBottom: "20px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
          }}
        >
          {/* SECTION TITLE */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: "14px",
              marginBottom: "18px",
              borderBottom: "1px solid #f3f4f6",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "15px",
                fontWeight: 700,
                color: "#111827",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#dc0208",
                }}
              />
              {sectionName}
            </h3>
            <span style={{ fontSize: "12px", color: "#6b7280" }}>
              {sectionFields.length} editable item{sectionFields.length === 1 ? "" : "s"}
            </span>
          </div>

          {/* SECTION FIELDS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {sectionFields.map((field) => {
              const currentValue = content[field.id]?.value ?? field.original;
              const isEdited = content[field.id] !== undefined && content[field.id].value !== field.original;

              return (
                <div key={field.id}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "6px",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "#374151",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      {field.label}
                      {isEdited && (
                        <span
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#16a34a",
                            background: "#dcfce7",
                            padding: "1px 6px",
                            borderRadius: "4px",
                          }}
                        >
                          Modified
                        </span>
                      )}
                    </label>

                    {isEdited && (
                      <button
                        type="button"
                        onClick={() => {
                          setContent((current) => {
                            const next = { ...current };
                            delete next[field.id];
                            return next;
                          });
                          setDirty(true);
                        }}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#9ca3af",
                          fontSize: "11px",
                          cursor: "pointer",
                          textDecoration: "underline",
                        }}
                      >
                        Reset this item
                      </button>
                    )}
                  </div>

                  {field.kind === "image" ? (
                    <div>
                      <img
                        src={currentValue}
                        alt={field.label}
                        style={{
                          width: "100%",
                          maxHeight: "150px",
                          objectFit: "contain",
                          background: "#f9fafb",
                          borderRadius: "8px",
                          border: "1px solid #e5e7eb",
                          marginBottom: "8px",
                        }}
                      />
                      <select
                        value={currentValue}
                        onChange={(e) => update(field, e.target.value)}
                        style={{
                          width: "100%",
                          padding: "9px 12px",
                          fontSize: "13px",
                          border: "1px solid #d1d5db",
                          borderRadius: "6px",
                          background: "#ffffff",
                        }}
                      >
                        <option value={field.original}>Default original image</option>
                        {media.map((image) => (
                          <option key={image.id} value={image.url}>
                            {image.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : field.kind === "link" ? (
                    <input
                      value={currentValue}
                      onChange={(e) => update(field, e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        fontSize: "13px",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        background: "#ffffff",
                      }}
                    />
                  ) : (
                    <textarea
                      rows={field.original.length > 90 ? 3 : 2}
                      maxLength={12000}
                      value={currentValue}
                      onChange={(e) => update(field, e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        fontSize: "13px",
                        lineHeight: "1.6",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        background: "#ffffff",
                        resize: "vertical",
                        boxSizing: "border-box",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
