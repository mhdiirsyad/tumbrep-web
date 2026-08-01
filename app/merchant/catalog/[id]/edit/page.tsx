import AddProductForm from "@/components/merchant/product-form";
import { getMerchantProduct } from "@/lib/actions/product.action";
import { checkUserStore } from "@/lib/actions/store.action";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export default async function EditProductPage({params}: {params: Promise<{id: string}>}) {
    const { id } = await params
    const productId = Number(id)
    if (Number.isNaN(productId)) notFound()

    const { success, data: product, storeId } = await getMerchantProduct(productId)

    if (!success || !storeId) redirect('/merchant/dashboard')
    if (!product) notFound()

    // Check is_verified saat edit
    const { store } = await checkUserStore()
    if (!store?.is_verified) {
        return (
            <div className="max-w-2xl mx-auto p-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <h2 className="text-lg font-semibold text-red-800 mb-2">Akses Ditolak</h2>
                    <p className="text-red-700 mb-4">
                        Toko Anda belum diverifikasi. Silakan hubungi admin untuk memverifikasi toko Anda sebelum mengedit produk.
                    </p>
                    <Link 
                        href="/merchant/catalog"
                        className="inline-block mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Kembali ke Katalog
                    </Link>
                </div>
            </div>
        );
    }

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
                    <h1 className="text-xl font-bold">Edit Produk</h1>
                    <p className="text-sm text-muted-foreground">Perbarui detail barang atau jasa Anda.</p>
                </div>
            </div>

            {/* Form yang sama dengan tambah produk, mode edit via prop product */}
            <AddProductForm storeId={storeId} product={product} />
        </div>
    )
}
