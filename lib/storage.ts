import { put, del, list } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

// If BLOB_READ_WRITE_TOKEN is set (Vercel provides this automatically once
// you connect Blob storage to your project), we use real persistent storage.
// Otherwise we fall back to the local filesystem so the whole admin flow can
// be built and tested without signing up for anything first. The local
// fallback is dev-only — it will NOT persist on serverless hosts like Vercel.
const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;

const LOCAL_DATA_DIR = path.join(process.cwd(), ".data-local");
const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const LOCAL_UPLOAD_URL_PREFIX = "/uploads";

async function ensureLocalDirs() {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.mkdir(LOCAL_UPLOAD_DIR, { recursive: true });
}

export type ManifestKey = "gallery" | "enquiries";

export type GalleryItem = {
  id: string;
  url: string;
  filename: string;
  caption: string;
  category: string;
  uploadedAt: string;
};

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
  submittedAt: string;
  emailed: boolean;
};

// Enquiries contain customer PII (name/phone/email). Rather than a guessable
// fixed pathname, derive an obscured-but-stable pathname from a server-only
// secret so the raw JSON isn't trivially discoverable by URL guessing. The
// admin UI itself is also password-protected — see lib/adminAuth.ts.
function obscuredPathname(key: string) {
  const secret = process.env.ADMIN_SESSION_SECRET || "vizag-elevators-dev-secret-change-me";
  const hash = crypto.createHmac("sha256", secret).update(key).digest("hex").slice(0, 16);
  return `data/${key}-${hash}.json`;
}

function manifestPathname(key: ManifestKey) {
  return key === "enquiries" ? obscuredPathname(key) : `data/${key}.json`;
}

function localManifestPath(key: ManifestKey) {
  return path.join(LOCAL_DATA_DIR, `${key}.json`);
}

export async function readManifest<T>(key: ManifestKey, fallback: T): Promise<T> {
  if (useBlob) {
    try {
      const pathname = manifestPathname(key);
      const { blobs } = await list({ prefix: pathname, limit: 1 });
      const found = blobs.find((b) => b.pathname === pathname);
      if (!found) return fallback;
      const res = await fetch(found.url, { cache: "no-store" });
      if (!res.ok) return fallback;
      return (await res.json()) as T;
    } catch {
      return fallback;
    }
  }
  try {
    await ensureLocalDirs();
    const raw = await fs.readFile(localManifestPath(key), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeManifest<T>(key: ManifestKey, data: T): Promise<void> {
  if (useBlob) {
    await put(manifestPathname(key), JSON.stringify(data), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }
  await ensureLocalDirs();
  await fs.writeFile(localManifestPath(key), JSON.stringify(data, null, 2));
}

export async function uploadImage(file: File): Promise<{ url: string; filename: string }> {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const filename = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;

  if (useBlob) {
    const blob = await put(`gallery/${filename}`, file, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.type || undefined,
    });
    return { url: blob.url, filename };
  }

  await ensureLocalDirs();
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(LOCAL_UPLOAD_DIR, filename), buffer);
  return { url: `${LOCAL_UPLOAD_URL_PREFIX}/${filename}`, filename };
}

export async function deleteImage(item: { url: string; filename: string }): Promise<void> {
  if (useBlob) {
    await del(item.url);
    return;
  }
  await fs.rm(path.join(LOCAL_UPLOAD_DIR, item.filename), { force: true });
}

export const storageMode = useBlob ? "vercel-blob" : "local-fs (dev only — will not persist on Vercel)";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
