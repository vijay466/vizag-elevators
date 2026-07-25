"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { Trash2, Upload, Loader2 } from "lucide-react";
import type { GalleryItem } from "@/lib/storage";

const CATEGORIES = [
  "Cabin Interiors",
  "Control Panels",
  "Glass Capsules",
  "Guide Rails",
  "Site Installation",
  "Safety Systems",
  "Door Mechanisms",
  "Finished Handover",
];

export default function AdminGalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function loadItems() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/gallery");
      const data = await res.json();
      if (res.ok) setItems(data.items || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleUpload(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("Choose an image first.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("caption", caption);
      formData.append("category", category);
      const res = await fetch("/api/admin/gallery", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
        return;
      }
      setItems((prev) => [data.item, ...prev]);
      setFile(null);
      setCaption("");
      (document.getElementById("gallery-file-input") as HTMLInputElement | null)?.value &&
        ((document.getElementById("gallery-file-input") as HTMLInputElement).value = "");
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this image? This can't be undone.")) return;
    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Delete failed.");
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <form onSubmit={handleUpload} className="panel-brushed space-y-4 p-6">
        <p className="eyebrow">Add Image</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label className="mb-2 block text-xs text-steel-500" htmlFor="gallery-file-input">
              Image file
            </label>
            <input
              id="gallery-file-input"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="w-full text-sm text-steel-300 file:mr-3 file:border-0 file:bg-brass file:px-3 file:py-2 file:text-shaft file:font-medium"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs text-steel-500" htmlFor="caption">
              Caption
            </label>
            <input
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Optional"
              className="w-full border border-shaft-line bg-shaft-panel px-3 py-2 text-sm text-ivory focus-ring"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs text-steel-500" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-shaft-line bg-shaft-panel px-3 py-2 text-sm text-ivory focus-ring"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
        {error && (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={uploading}
          className="btn-primary disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Uploading…
            </>
          ) : (
            <>
              <Upload size={16} /> Upload
            </>
          )}
        </button>
      </form>

      <div className="mt-10">
        <p className="eyebrow mb-5">{items.length} image{items.length === 1 ? "" : "s"}</p>
        {loading ? (
          <p className="text-sm text-steel-500">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-steel-500">
            No images yet — upload one above. It'll appear on the public Gallery page immediately.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.id} className="group relative overflow-hidden border border-shaft-line">
                <div className="relative aspect-square w-full bg-shaft-panel">
                  <Image
                    src={item.url}
                    alt={item.caption || item.category}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-2">
                  <p className="truncate text-xs text-ivory">{item.caption || item.category}</p>
                  <p className="truncate text-[0.65rem] text-steel-500">{item.category}</p>
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  disabled={deletingId === item.id}
                  aria-label={`Delete ${item.caption || item.category}`}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center bg-shaft/80 text-steel-300 opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100 focus-ring disabled:opacity-60"
                >
                  {deletingId === item.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
