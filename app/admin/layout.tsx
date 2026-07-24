import { requireAuth } from "@/lib/auth/check-role";
import { Contact, House, Info, LogOut, MountainSnow, Newspaper, Package } from "lucide-react";
import AppDrawer from "@/components/app/app-drawer";

export const metadata = {
    title: "Tumbrep | Admin",
    description: "Admin Dashboard",
}

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Proteksi: hanya admin yang boleh akses
    const user = await requireAuth(["admin"]);
    const navItems = [
        { name: 'Home', href: '/admin/dashboard', icon: <House className="h-5 w-5" /> },
        { name: 'Produk', href: '/admin/catalog', icon: <Package className="h-5 w-5" /> },
        { name: 'Berita', href: '/admin/article', icon: <Newspaper className="h-5 w-5" /> },
        { name: 'Wisata', href: '/admin/tour', icon: <MountainSnow className="h-5 w-5" /> },
        { name: 'Profil', href: '/admin/profile', icon: <Info className="h-5 w-5" /> },
        { name: 'Kontak', href: '/admin/contact', icon: <Contact className="h-5 w-5" /> },
        { name: 'Logout', href: '/auth/logout', icon: <LogOut className="h-5 w-5" /> },
    ]

    return (
        <div className="relative">
            {/* Sidebar */}
            <div className="fixed top-0 w-full right-0 z-50 bg-white shadow-sm flex items-center justify-between px-4 md:px-8 h-16 gap-2">
                <div className="top-4 right-4">
                    <AppDrawer title="Admin Panel" description="Admin menu bar" navItems={navItems} />
                </div>
            </div>

            {/* Main Content */}
            <main className="p-2 mt-16">
                {children}
            </main>
        </div>
    );
}
