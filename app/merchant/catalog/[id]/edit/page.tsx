import AddProductForm from "@/components/merchant/product-form";
import { getMerchantProduct } from "@/lib/actions/product.action";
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
