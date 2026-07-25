import Link from "next/link";
import { Images, Inbox, AlertTriangle } from "lucide-react";
import { readManifest, storageMode, type GalleryItem, type Enquiry } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const [gallery, enquiries] = await Promise.all([
    readManifest<GalleryItem[]>("gallery", []),
    readManifest<Enquiry[]>("enquiries", []),
  ]);

  const isDevStorage = storageMode.includes("dev only");

  return (
    <div>
      <h1 className="font-display text-3xl text-ivory">Dashboard</h1>
      <p className="mt-2 text-sm text-steel-300">
        Manage gallery images and view customer enquiries.
      </p>

      {isDevStorage && (
        <div className="mt-6 flex items-start gap-3 border border-brass/40 bg-brass/5 p-4 text-sm text-brass">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <p>
            Storage is currently running on the local filesystem (dev mode) — uploaded images
            and enquiries won&apos;t persist once deployed to Vercel. Connect Vercel Blob storage
            and set <code className="font-mono">BLOB_READ_WRITE_TOKEN</code> before going live.
            See the README for the two-click setup.
          </p>
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Link href="/admin/gallery" className="panel-brushed p-7 hover:border-brass">
          <Images className="text-brass" size={26} />
          <p className="mt-4 font-display text-2xl text-ivory">{gallery.length}</p>
          <p className="mt-1 text-sm text-steel-300">Gallery images — manage</p>
        </Link>
        <Link href="/admin/enquiries" className="panel-brushed p-7 hover:border-brass">
          <Inbox className="text-brass" size={26} />
          <p className="mt-4 font-display text-2xl text-ivory">{enquiries.length}</p>
          <p className="mt-1 text-sm text-steel-300">
            Enquiries received{" "}
            {enquiries.length > 0 && (
              <span className="text-signal">
                · {enquiries.filter((e) => !e.emailed).length} not emailed
              </span>
            )}
          </p>
        </Link>
      </div>
    </div>
  );
}
