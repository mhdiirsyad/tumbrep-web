import AddProductForm from "@/components/merchant/add-product-form";
import { checkUserStore } from "@/lib/actions/store.action";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AddProductPage() {
    const {isAuth, store} = await checkUserStore();

    if(!isAuth) redirect('/auth/sign-in')
    if(!store) redirect('/merchant/dashboard')

    return (
        <div className="max-w-2xl mx-auto">
            {/* Header dengan tombol kembali */}
            <div className="flex items-center gap-3 mb-6">
                <Link 
                href="/merchant/catalog" 
                className="p-2 bg-white border rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                <ChevronLeft className="w-5 h-5" />
                </Link>
                <div>
                <h1 className="text-xl font-bold">Tambah Produk Baru</h1>
                <p className="text-sm text-muted-foreground">Masukkan detail barang atau jasa Anda.</p>
                </div>
            </div>

            {/* Memanggil Client Component dan mengirimkan ID Toko */}
            <AddProductForm storeId={store.id} />
        </div>
    )
}