import DetailProductCard from "@/components/merchant/product-detail-card";
import ProductDetailSkeleton from "@/components/merchant/product-detail-skeleton";
import { Button } from "@/components/ui/button";
import { ChevronLeft, EditIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default async function DetailProductPage({params}: {params: Promise<{id: string}>}) {
    const { id } = await params
    const productId = Number(id)
    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <Link
                href="/merchant/catalog"
                className="p-2 bg-white border rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5" />
                </Link>
                <div className="flex justify-between items-center w-full">
                    <div>
                        <h1 className="text-xl md:text-2xl font-semibold">Detail Produk</h1>
                        <p className="text-sm text-muted-foreground mt-1">Detail informasi produk</p>
                    </div>
                    
                    {/* Tombol Edit Produk */}
                    <Link href={`/merchant/catalog/${id}/edit`} className="flex items-center gap-2">
                        <Button className="flex items-center gap-2">
                            <EditIcon className="w-4 h-4 mr-2" />
                            Perbarui Produk
                        </Button>
                    </Link>
                </div>
            </div>
            <Suspense fallback={<ProductDetailSkeleton />}>
                <DetailProductCard productId={productId} />
            </Suspense>
        </div>
    )
}
