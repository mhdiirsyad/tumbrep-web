import VerifyButton from "@/components/app/verify-button";
import ProductCard from "@/components/merchant/product-card";
import { getMerchantById } from "@/lib/actions/admin.action";

export default async function AdminMerchantDetailPage({params}: {params: Promise<{id: string}>}) {
    const { id } = await params
    const storeId = Number(id)
    const { success, data } = await getMerchantById(storeId)

    return (
        <div className="max-w-5xl mx-auto py-4 w-full">
            {!success || !data ? (
                <p className="text-gray-500">Merchant {id} tidak ditemukan</p>
            ) : (
                <div>
                    <h1 className="text-2xl font-bold">{data.name}</h1>
                    <VerifyButton storeId={storeId} isVerified={data.is_verified!} />

                    {data.products.length === 0 ? (
                        <p className="text-gray-500 mt-4">Merchant ini belum memiliki produk.</p>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                            {data.products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                    
                </div>
            )}
        </div>
    )
}