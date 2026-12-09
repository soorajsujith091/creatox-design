"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { Search, Upload, X, Check, Image as ImageIcon, Loader2 } from "lucide-react";

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  path?: string;
  category?: string;
  created_at?: string;
}

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  title?: string;
  currentValue?: string;
}

export function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  title = "Select Image from Library",
  currentValue = "",
}: MediaPickerModalProps) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [highlightedUrl, setHighlightedUrl] = useState<string>(currentValue);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync current value when modal opens
  useEffect(() => {
    if (isOpen) {
      setHighlightedUrl(currentValue);
      loadMedia();
    }
  }, [isOpen, currentValue]);

  async function loadMedia() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cms/media/");
      if (!res.ok) throw new Error("Failed to load media files");
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error fetching images");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "uploads");

    try {
      const res = await fetch("/api/cms/media/", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      // Prepend to items list and select immediately
      const newItem: MediaItem = {
        id: data.id || `uploads/${data.name}`,
        name: data.name,
        url: data.url,
        path: data.path,
        category: "Uploads",
      };
      setItems((prev) => [newItem, ...prev]);
      setHighlightedUrl(data.url);
      setSelectedCategory("All");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to upload image");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    items.forEach((item) => {
      if (item.category) cats.add(item.category);
    });
    return Array.from(cats);
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        (item.url && item.url.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, search]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.82)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1080px",
          height: "88vh",
          maxHeight: "850px",
          background: "#0c0a0e",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "16px",
          boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.9)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          color: "#fff",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 24px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            background: "rgba(255, 255, 255, 0.02)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "rgba(220, 38, 38, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#dc2626",
              }}
            >
              <ImageIcon size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: "17px", fontWeight: 600 }}>{title}</h3>
              <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>
                Browse existing media library or upload a new photo directly
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                background: "#dc2626",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                borderRadius: "8px",
                cursor: uploading ? "not-allowed" : "pointer",
                transition: "background 0.2s",
                opacity: uploading ? 0.7 : 1,
              }}
            >
              {uploading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <Upload size={16} /> Upload New Image
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                disabled={uploading}
                onChange={handleUpload}
                style={{ display: "none" }}
              />
            </label>

            <button
              onClick={onClose}
              type="button"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ccc",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Toolbar: Search & Categories */}
        <div
          style={{
            padding: "14px 24px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "14px",
            background: "rgba(0, 0, 0, 0.3)",
          }}
        >
          {/* Category Tabs */}
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontWeight: 500,
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                  background:
                    selectedCategory === cat
                      ? "rgba(220, 38, 38, 0.25)"
                      : "rgba(255, 255, 255, 0.04)",
                  color: selectedCategory === cat ? "#fff" : "#999",
                  outline:
                    selectedCategory === cat
                      ? "1px solid rgba(220, 38, 38, 0.5)"
                      : "1px solid transparent",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div
            style={{
              position: "relative",
              minWidth: "240px",
              maxWidth: "320px",
              flex: 1,
            }}
          >
            <Search
              size={15}
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#666",
              }}
            />
            <input
              type="text"
              placeholder="Search by file name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "7px 12px 7px 34px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                color: "#fff",
                fontSize: "13px",
                outline: "none",
              }}
            />
          </div>
        </div>

        {/* Error notification if any */}
        {error && (
          <div
            style={{
              padding: "10px 24px",
              background: "rgba(220, 38, 38, 0.15)",
              borderBottom: "1px solid rgba(220, 38, 38, 0.3)",
              color: "#fca5a5",
              fontSize: "13px",
            }}
          >
            {error}
          </div>
        )}

        {/* Grid Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "16px",
            alignContent: "start",
            gridAutoRows: "max-content",
            minHeight: 0,
          }}
        >
          {loading && (
            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "60px 0",
                color: "#777",
              }}
            >
              <Loader2
                size={30}
                className="animate-spin"
                style={{ margin: "0 auto 12px", color: "#dc2626" }}
              />
              <p style={{ fontSize: "14px" }}>Scanning media assets…</p>
            </div>
          )}

          {!loading && filteredItems.length === 0 && (
            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "60px 0",
                color: "#666",
              }}
            >
              <ImageIcon size={38} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
              <p style={{ fontSize: "15px", color: "#aaa", margin: "0 0 6px" }}>
                No images found matching criteria.
              </p>
              <small>Click &quot;Upload New Image&quot; above to add one right now.</small>
            </div>
          )}

          {!loading &&
            filteredItems.map((item) => {
              const isSelected = highlightedUrl === item.url;
              return (
                <div
                  key={item.id}
                  onClick={() => setHighlightedUrl(item.url)}
                  onDoubleClick={() => {
                    onSelect(item.url);
                    onClose();
                  }}
                  style={{
                    position: "relative",
                    borderRadius: "10px",
                    overflow: "hidden",
                    minHeight: "175px",
                    height: "auto",
                    background: "rgba(255, 255, 255, 0.03)",
                    border: isSelected
                      ? "2px solid #dc2626"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      width: "100%",
                      height: "120px",
                      minHeight: "120px",
                      background: "#050406",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <img
                      src={item.url}
                      alt={item.name}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: item.category === "Logos" ? "contain" : "cover",
                        padding: item.category === "Logos" ? "12px" : "0",
                      }}
                    />

                    {isSelected && (
                      <div
                        style={{
                          position: "absolute",
                          top: "8px",
                          right: "8px",
                          width: "22px",
                          height: "22px",
                          borderRadius: "50%",
                          background: "#dc2626",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
                        }}
                      >
                        <Check size={14} />
                      </div>
                    )}

                    {item.category && (
                      <span
                        style={{
                          position: "absolute",
                          bottom: "6px",
                          left: "6px",
                          background: "rgba(0,0,0,0.7)",
                          backdropFilter: "blur(4px)",
                          color: "#ddd",
                          fontSize: "10px",
                          fontWeight: 500,
                          padding: "2px 6px",
                          borderRadius: "4px",
                        }}
                      >
                        {item.category}
                      </span>
                    )}
                  </div>

                  {/* Caption */}
                  <div style={{ padding: "8px 10px", background: "rgba(0,0,0,0.4)" }}>
                    <div
                      title={item.name}
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        color: isSelected ? "#fff" : "#bbb",
                      }}
                    >
                      {item.name}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Footer actions */}
        <div
          style={{
            padding: "16px 24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            background: "rgba(255, 255, 255, 0.02)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: "12px", color: "#888", display: "flex", alignItems: "center", gap: "8px" }}>
            {highlightedUrl ? (
              <>
                <span style={{ color: "#aaa" }}>Selected:</span>
                <code
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    color: "#fff",
                    fontSize: "12px",
                    maxWidth: "400px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    display: "inline-block",
                  }}
                >
                  {highlightedUrl}
                </code>
              </>
            ) : (
              <span>Double-click or click an image above to choose it</span>
            )}
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "8px 16px",
                background: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "8px",
                color: "#ccc",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!highlightedUrl}
              onClick={() => {
                if (highlightedUrl) {
                  onSelect(highlightedUrl);
                  onClose();
                }
              }}
              style={{
                padding: "8px 20px",
                background: highlightedUrl ? "#dc2626" : "rgba(255, 255, 255, 0.1)",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: highlightedUrl ? "pointer" : "not-allowed",
                transition: "background 0.2s",
              }}
            >
              Use Selected Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
