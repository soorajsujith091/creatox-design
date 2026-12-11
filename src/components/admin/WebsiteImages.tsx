"use client";

import { useEffect, useMemo, useState } from "react";
import type { Media } from "@/lib/cms/types";
import { MediaPickerModal } from "./MediaPickerModal";
import { Image as ImageIcon, Save, RotateCcw, Search, Copy, Trash2, Check } from "lucide-react";

type Slot = { key: string; group?: string; label: string; url: string };

export function WebsiteImages({
  media,
  onRefreshMedia,
}: {
  media: Media[];
  onRefreshMedia?: () => Promise<void> | void;
}) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [status, setStatus] = useState("");
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [activeSlotKey, setActiveSlotKey] = useState<string | null>(null);
  const [slotGroup, setSlotGroup] = useState<string>("All");

  // Media Library filtering & quick-assignment state
  const [mediaSearch, setMediaSearch] = useState("");
  const [mediaCategory, setMediaCategory] = useState("All");
  const [quickAssignSlot, setQuickAssignSlot] = useState<Record<string, string>>({});
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function loadSlots() {
    try {
      const response = await fetch("/api/cms/images/", { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load website images.");
      const list: Slot[] = await response.json();

      // Ensure Blog Hero slot is available in the admin panel
      if (!list.some((s) => s.key === "hero_blog")) {
        let blogUrl = "/images/creatox-blog-hero-tunnel.webp";
        try {
          const imgRes = await fetch("/api/images/", { cache: "no-store" });
          if (imgRes.ok) {
            const imgData = await imgRes.json();
            if (imgData["hero_blog"]) blogUrl = imgData["hero_blog"];
          }
        } catch {}
        list.push({
          key: "hero_blog",
          group: "Page Heroes",
          label: "Blog & Insights Hero (/blog/)",
          url: blogUrl,
        });
      }

      setSlots(list);
    } catch (error) {
      setStatus((error as Error).message);
    }
  }

  useEffect(() => {
    void loadSlots();
  }, []);

  async function save(slot: Slot) {
    setSavingKey(slot.key);
    setStatus("");
    try {
      const response = await fetch("/api/cms/images/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(slot),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || data.message || "Unable to save image.");
      setStatus(`✓ "${slot.label}" updated. Refresh the website page to see your new image.`);
      await loadSlots();
    } catch (error) {
      setStatus((error as Error).message);
    } finally {
      setSavingKey(null);
    }
  }

  async function resetSlot(slot: Slot) {
    if (!confirm(`Revert "${slot.label}" back to its default built-in website image?`)) return;
    setSavingKey(slot.key);
    setStatus("");
    try {
      const response = await fetch("/api/cms/images/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", key: slot.key }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to reset image slot.");
      setStatus(`✓ "${slot.label}" restored to default website artwork.`);
      await loadSlots();
    } catch (error) {
      setStatus((error as Error).message);
    } finally {
      setSavingKey(null);
    }
  }

  async function quickAssign(mediaItem: Media) {
    const targetKey = quickAssignSlot[mediaItem.id];
    if (!targetKey) return;
    const slot = slots.find((s) => s.key === targetKey);
    if (!slot) return;
    await save({ ...slot, url: mediaItem.url });
  }

  async function deleteMediaItem(mediaItem: Media) {
    if (!confirm(`Permanently delete uploaded file "${mediaItem.name}"?`)) return;
    setDeletingId(mediaItem.id);
    setStatus("");
    try {
      const res = await fetch("/api/cms/media/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id: mediaItem.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete file.");
      setStatus(`✓ Deleted "${mediaItem.name}".`);
      if (onRefreshMedia) await onRefreshMedia();
    } catch (error) {
      setStatus((error as Error).message);
    } finally {
      setDeletingId(null);
    }
  }

  const slotGroups = useMemo(() => {
    const groups = new Set<string>(["All"]);
    slots.forEach((s) => {
      if (s.group) groups.add(s.group);
    });
    return Array.from(groups);
  }, [slots]);

  const visibleSlots = useMemo(() => {
    if (slotGroup === "All") return slots;
    return slots.filter((s) => s.group === slotGroup);
  }, [slots, slotGroup]);

  const mediaCategories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    media.forEach((m) => {
      if (m.category) cats.add(m.category);
    });
    return Array.from(cats);
  }, [media]);

  const filteredMedia = useMemo(() => {
    const q = mediaSearch.toLowerCase().trim();
    return media.filter((m) => {
      const matchesCat = mediaCategory === "All" || m.category === mediaCategory;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        (m.category && m.category.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [media, mediaCategory, mediaSearch]);

  const activeSlot = slots.find((s) => s.key === activeSlotKey);

  return (
    <section className="cms-website-images">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
        <div>
          <h2>Website Page &amp; Section Image Slots</h2>
          <p style={{ color: "#666", margin: "4px 0 0" }}>
            Control Home banners, Service card covers, and inner Page Hero backgrounds directly from here.
          </p>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {slotGroups.map((g) => (
            <button
              key={g}
              type="button"
              className={slotGroup === g ? "" : "cms-secondary"}
              onClick={() => setSlotGroup(g)}
              style={{
                padding: "6px 12px",
                fontSize: 12,
                borderRadius: 6,
                background: slotGroup === g ? "#dc0208" : undefined,
                color: slotGroup === g ? "#fff" : undefined,
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {status && (
        <p
          role="status"
          className="cms-notice"
          style={{
            marginTop: 16,
            background: status.startsWith("✓") ? "rgba(34, 197, 94, 0.12)" : undefined,
            color: status.startsWith("✓") ? "#15803d" : undefined,
            borderColor: status.startsWith("✓") ? "rgba(34, 197, 94, 0.3)" : undefined,
          }}
        >
          {status}
        </p>
      )}

      <div className="cms-media-grid">
        {visibleSlots.map((slot) => {
          const isSaving = savingKey === slot.key;
          return (
            <article key={slot.key} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#111",
                  borderRadius: 8,
                  overflow: "hidden",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={slot.url}
                  alt={`${slot.label} preview`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {slot.group && (
                  <span
                    style={{
                      position: "absolute",
                      top: 8,
                      left: 8,
                      background: "rgba(0,0,0,0.72)",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 600,
                      padding: "2px 7px",
                      borderRadius: 4,
                    }}
                  >
                    {slot.group}
                  </span>
                )}
              </div>

              <div>
                <strong style={{ margin: "4px 0 0", fontSize: 13 }}>{slot.label}</strong>
              </div>

              <div style={{ display: "flex", gap: 6, marginTop: "auto" }}>
                <button
                  type="button"
                  className="cms-secondary"
                  onClick={() => setActiveSlotKey(slot.key)}
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 5,
                    fontSize: 12,
                    padding: "7px 8px",
                  }}
                >
                  <ImageIcon size={14} /> Browse
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => save(slot)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: 12,
                    padding: "7px 12px",
                    background: "#dc0208",
                    color: "#fff",
                    borderRadius: 6,
                    border: "none",
                    cursor: isSaving ? "not-allowed" : "pointer",
                  }}
                >
                  <Save size={13} /> {isSaving ? "…" : "Save"}
                </button>

                <button
                  type="button"
                  className="cms-secondary"
                  disabled={isSaving}
                  onClick={() => resetSlot(slot)}
                  title="Reset to built-in default image"
                  style={{ padding: "7px 9px", fontSize: 12 }}
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Media Library Grid */}
      <div style={{ marginTop: 52, paddingTop: 28, borderTop: "1px solid #e5e5e5" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
          <div>
            <h2>Media Library ({filteredMedia.length})</h2>
            <p style={{ color: "#666", margin: "4px 0 0", fontSize: 13 }}>
              Upload PNG, JPEG, WebP or GIF (up to 20 MB), copy URLs, or assign any image straight to a Website Section below.
            </p>
          </div>

          <div style={{ position: "relative", minWidth: 240 }}>
            <Search
              size={15}
              style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#888" }}
            />
            <input
              type="text"
              className="cms-search"
              placeholder="Search image files…"
              value={mediaSearch}
              onChange={(e) => setMediaSearch(e.target.value)}
              style={{ marginBottom: 0, paddingLeft: 32, width: "100%" }}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 14 }}>
          {mediaCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={mediaCategory === cat ? "" : "cms-secondary"}
              onClick={() => setMediaCategory(cat)}
              style={{
                padding: "5px 12px",
                fontSize: 12,
                borderRadius: 6,
                background: mediaCategory === cat ? "#111" : undefined,
                color: mediaCategory === cat ? "#fff" : undefined,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="cms-media-grid">
          {filteredMedia.map((m) => {
            const canDelete = m.id.startsWith("uploads/") || m.id.startsWith("team/");
            const targetKey = quickAssignSlot[m.id] || "";
            const isCopied = copiedId === m.id;
            return (
              <article key={m.id} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ position: "relative" }}>
                  <img
                    src={m.url}
                    alt={m.name}
                    loading="lazy"
                    style={{
                      background: m.category === "Logos" ? "#161618" : "#eee",
                      objectFit: m.category === "Logos" ? "contain" : "cover",
                      padding: m.category === "Logos" ? 10 : 0,
                    }}
                  />
                  {m.category && (
                    <span
                      style={{
                        position: "absolute",
                        top: 6,
                        left: 6,
                        background: "rgba(0,0,0,0.7)",
                        color: "#fff",
                        fontSize: 10,
                        fontWeight: 600,
                        padding: "2px 6px",
                        borderRadius: 4,
                      }}
                    >
                      {m.category}
                    </span>
                  )}
                </div>

                <strong style={{ margin: "4px 0 0", fontSize: 12 }}>{m.name}</strong>

                {/* Quick Assign Directly to Website Slot */}
                <div style={{ display: "flex", gap: 6, marginTop: "auto" }}>
                  <select
                    value={targetKey}
                    aria-label={`Assign ${m.name} to website slot`}
                    onChange={(e) => setQuickAssignSlot((prev) => ({ ...prev, [m.id]: e.target.value }))}
                    style={{ flex: 1, fontSize: 11, padding: "5px 6px", minWidth: 0 }}
                  >
                    <option value="">Assign to page/slot…</option>
                    {slots.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={!targetKey || savingKey === targetKey}
                    onClick={() => void quickAssign(m)}
                    style={{
                      fontSize: 11,
                      padding: "5px 10px",
                      background: targetKey ? "#dc0208" : "#ddd",
                      color: targetKey ? "#fff" : "#888",
                      border: "none",
                      borderRadius: 6,
                      cursor: targetKey ? "pointer" : "not-allowed",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Apply
                  </button>
                </div>

                {/* Copy URL & Safe Delete */}
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    type="button"
                    className="cms-secondary"
                    style={{
                      flex: 1,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 5,
                      fontSize: 12,
                      padding: "6px 8px",
                    }}
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(m.url);
                        setCopiedId(m.id);
                        setTimeout(() => setCopiedId((cur) => (cur === m.id ? null : cur)), 1800);
                      } catch {
                        setStatus(m.url);
                      }
                    }}
                  >
                    {isCopied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy URL</>}
                  </button>

                  {canDelete && (
                    <button
                      type="button"
                      className="cms-secondary"
                      disabled={deletingId === m.id}
                      onClick={() => void deleteMediaItem(m)}
                      title="Delete uploaded file"
                      style={{
                        color: "#dc0208",
                        borderColor: "#fcdede",
                        padding: "6px 9px",
                        display: "inline-flex",
                        alignItems: "center",
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {!filteredMedia.length && (
          <p className="cms-empty">No images match your filter. Upload a new image using the button at the top right.</p>
        )}
      </div>

      {activeSlotKey && activeSlot && (
        <MediaPickerModal
          isOpen={true}
          title={`Choose image for: ${activeSlot.label}`}
          currentValue={activeSlot.url}
          onClose={() => setActiveSlotKey(null)}
          onSelect={(url) => {
            setSlots((current) =>
              current.map((item) => (item.key === activeSlotKey ? { ...item, url } : item))
            );
          }}
        />
      )}
    </section>
  );
}
