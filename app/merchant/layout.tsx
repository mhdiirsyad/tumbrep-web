import Link from 'next/link';
import { Package, LayoutDashboard, User } from 'lucide-react';
import { requireAuth } from '@/lib/auth/check-role';
import { redirect } from 'next/navigation';
import { checkUserStore } from '@/lib/actions/store.action';

export const metadata = {
  title: "Tumbrep | Merchant",
  description: "Portal Merchant Tumbrep",
}
export default async function MerchantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Proteksi: hanya merchant & admin yang boleh akses
  await requireAuth(["merchant", "admin"]);
  
  const { isAuth, store, user } = await checkUserStore();
  
  if (!isAuth) redirect('/auth/sign-in');

  // Ekstrak inisial nama untuk Avatar (misal: "Budi Santoso" -> "BS")
  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name.substring(0, 2).toUpperCase()
    : 'UM';

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      
      {/* 1. DESKTOP SIDEBAR (Sembunyi di Mobile, Tampil di layar Medium ke atas) */}
      <aside className="hidden md:flex w-64 bg-white border-r flex-col z-20">
        <div className="p-6 border-b flex items-center gap-3">
          {/* Avatar Desktop */}
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            {initials}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm line-clamp-1">{store?.name || 'Toko Baru'}</span>
            <span className="text-xs text-gray-500">Portal UMKM</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/merchant/dashboard" className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Beranda</span>
          </Link>
          
          {store && store.is_verified && (
            <Link href="/merchant/catalog" className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors">
              <Package className="w-5 h-5" />
              <span className="font-medium">Produk</span>
            </Link>
          )}

          <Link href="/merchant/profile" className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors">
            <User className="w-5 h-5" />
            <span className="font-medium">Profil</span>
          </Link>
        </nav>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* pb-20 (padding-bottom) sangat penting di sini agar konten paling 
          bawah tidak tertutup oleh Bottom Navigation Bar di mobile 
        */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </main>
      </div>

      {/* 3. MOBILE BOTTOM NAVIGATION (Tampil di Mobile, Sembunyi di Desktop) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        <div className="flex justify-around items-center h-16">
          <Link href="/merchant/dashboard" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-blue-600 transition-colors active:bg-gray-50">
            <LayoutDashboard className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium">Beranda</span>
          </Link>
          
          {store && store.is_verified && (
            <Link href="/merchant/catalog" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-blue-600 transition-colors active:bg-gray-50">
              <Package className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Produk</span>
            </Link>
          )}

          <Link href="/merchant/profile" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-blue-600 transition-colors active:bg-gray-50">
            {/* Avatar Mobile */}
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold mb-1 border border-blue-200">
              {initials}
            </div>
            <span className="text-[10px] font-medium">Profil</span>
          </Link>
        </div>
      </nav>
      
    </div>
  );
}