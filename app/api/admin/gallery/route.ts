import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  readManifest,
  writeManifest,
  uploadImage,
  deleteImage,
  type GalleryItem,
  MAX_IMAGE_BYTES,
  ALLOWED_IMAGE_TYPES,
} from "@/lib/storage";

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await readManifest<GalleryItem[]>("gallery", []);
  return NextResponse.json({ items: items.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt)) });
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const caption = String(form?.get("caption") ?? "");
  const category = String(form?.get("category") ?? "Uncategorised");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: "Unsupported file type. Use JPG, PNG, WEBP, or GIF." },
      { status: 400 }
    );
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json({ error: "File is too large. Max 8MB." }, { status: 400 });
  }

  try {
    const { url, filename } = await uploadImage(file);
    const items = await readManifest<GalleryItem[]>("gallery", []);
    const newItem: GalleryItem = {
      id: crypto.randomUUID(),
      url,
      filename,
      caption,
      category,
      uploadedAt: new Date().toISOString(),
    };
    await writeManifest("gallery", [newItem, ...items]);
    return NextResponse.json({ item: newItem });
  } catch (err) {
    console.error("Gallery upload error:", err);
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const { id } = body ?? {};
  if (!id) {
    return NextResponse.json({ error: "Missing image id." }, { status: 400 });
  }

  const items = await readManifest<GalleryItem[]>("gallery", []);
  const target = items.find((i) => i.id === id);
  if (!target) {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }

  try {
    await deleteImage(target);
  } catch (err) {
    console.error("Gallery delete error:", err);
    // Continue removing it from the manifest even if the underlying file
    // delete failed, so the admin UI doesn't get stuck on a broken entry.
  }

  await writeManifest(
    "gallery",
    items.filter((i) => i.id !== id)
  );
  return NextResponse.json({ ok: true });
}
