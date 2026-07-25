import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import LogoutButton from "@/components/admin/LogoutButton";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isAdminAuthenticated()) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen">
      <div className="border-b border-shaft-line bg-shaft-panel">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 lg:px-10">
          <div className="flex items-center gap-8">
            <Link href="/admin" className="font-display text-lg text-ivory">
              Admin <span className="text-brass">Panel</span>
            </Link>
            <nav className="hidden gap-6 text-sm sm:flex">
              <Link href="/admin" className="text-steel-300 hover:text-brass focus-ring">
                Dashboard
              </Link>
              <Link href="/admin/gallery" className="text-steel-300 hover:text-brass focus-ring">
                Gallery
              </Link>
              <Link href="/admin/enquiries" className="text-steel-300 hover:text-brass focus-ring">
                Enquiries
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs text-steel-500 hover:text-brass focus-ring">
              View site →
            </Link>
            <LogoutButton />
          </div>
        </div>
        <div className="mx-auto flex max-w-5xl gap-6 px-5 pb-4 text-sm sm:hidden lg:px-10">
          <Link href="/admin/gallery" className="text-steel-300 hover:text-brass">Gallery</Link>
          <Link href="/admin/enquiries" className="text-steel-300 hover:text-brass">Enquiries</Link>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-5 py-12 lg:px-10">{children}</div>
    </div>
  );
}
