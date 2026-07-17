// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
// import { checkUserStore } from "@/lib/actions/store.action";
// import { HomeIcon, Package } from "lucide-react";
// import Link from "next/link";
// import { redirect } from "next/navigation";
// import { ReactNode } from "react";

// export default async function MerchantLayout({children}: {children: ReactNode}) {
//     const {isAuth, store} = await checkUserStore()
//     if(!isAuth) redirect('/auth/login')
//     return (
//         <div className="flex w-full min-h-screen bg-gray-50">
//             {/* Sidebar Navigation */}
//             {/* <aside className="w-64 bg-white border-r flex flex-col">
//                 <div className="p-6 border-b">
//                 <h2 className="font-bold text-lg text-blue-600 flex items-center gap-2">
//                     <Store className="w-5 h-5" />
//                     Portal UMKM
//                 </h2>
//                 </div>
                
//                 <nav className="flex-1 p-4 space-y-2">
//                 <Link 
//                     href="/merchant/dashboard" 
//                     className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
//                 >
//                     <LayoutDashboard className="w-4 h-4" />
//                     Beranda
//                 </Link>
                
//                 {/* Menu Produk hanya aktif jika sudah memiliki toko */}
//                 {/* {store && (
//                     <Link 
//                     href="/merchant/produk" 
//                     className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
//                     >
//                     <Package className="w-4 h-4" />
//                     Katalog Produk
//                     </Link>
//                 )}
//                 </nav>

//                 <div className="p-4 border-t">
//                 <button className="flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg text-red-600 hover:bg-red-50 transition-colors">
//                     <LogOut className="w-4 h-4" />
//                     Keluar Akun
//                 </button>
//                 </div> */}
//             {/* </aside> */} 

//             {/* Main Content Area */}
//             <main className="flex-1 overflow-y-auto p-8">
//                 {children}
//             </main>
//             <div className="fixed bottom-0 inset-x-0 w-full bg-white border-t p-4 flex justify-center items-center">
//                 <NavigationMenu className="w-full max-w-none justify-center">
//                     <NavigationMenuList className="flex w-full flex-1 justify-between items-center gap-4 min-w-100 p-2">
//                         <NavigationMenuItem className="flex flex-col items-center">
//                             <HomeIcon className="w-6 h-6" />
//                             <Link href="/merchant/dashboard" className="text-sm">
//                                 Beranda 
//                             </Link>
//                         </NavigationMenuItem>
//                         <NavigationMenuItem className="flex flex-col items-center">
//                             <Package className="w-6 h-6" />
//                             <Link href="/merchant/catalog" className="text-sm">Katalog</Link>
//                         </NavigationMenuItem>
//                         <NavigationMenuItem className="flex flex-col items-center">
//                             <NavigationMenuTrigger>
//                                 <Avatar>
//                                     <AvatarImage src={store?.profile || '/default-profile.png'} alt='Profile' />
//                                 </Avatar>
//                             </NavigationMenuTrigger>    
//                         </NavigationMenuItem>
//                     </NavigationMenuList>
//                 </NavigationMenu>
//             </div>
//         </div>
//     )
// }
import Link from 'next/link';
import { Package, LayoutDashboard, User } from 'lucide-react';
import { redirect } from 'next/navigation';
import { checkUserStore } from '@/lib/actions/store.action';

export default async function MerchantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuth, store, user } = await checkUserStore();
  
  if (!isAuth) redirect('/auth/login');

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
          
          {store && (
            <Link href="/merchant/catalog" className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors">
              <Package className="w-5 h-5" />
              <span className="font-medium">Produk</span>
            </Link>
          )}

          <Link href="/merchant/profil" className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors">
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
          
          {store && (
            <Link href="/merchant/catalog" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-blue-600 transition-colors active:bg-gray-50">
              <Package className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Produk</span>
            </Link>
          )}

          <Link href="/merchant/profil" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-blue-600 transition-colors active:bg-gray-50">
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