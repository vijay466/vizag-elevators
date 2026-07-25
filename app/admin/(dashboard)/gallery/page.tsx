import AdminGalleryManager from "@/components/admin/AdminGalleryManager";

export default function AdminGalleryPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-ivory">Gallery</h1>
      <p className="mt-2 text-sm text-steel-300">
        Add or remove images shown on the public Gallery page.
      </p>
      <div className="mt-8">
        <AdminGalleryManager />
      </div>
    </div>
  );
}
