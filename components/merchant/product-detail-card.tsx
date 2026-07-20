import { getMerchantProduct } from "@/lib/actions/product.action";
import Image from "next/image";

export default async function DetailProductCard({ productId }: { productId: number }) {
    const { data: product } = await getMerchantProduct(productId)

    return (
        product ? (
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-gray-100">
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={400}
                        height={400}
                        loading="eager"
                        className="object-cover w-full h-full"
                    />
                </div>
                <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
                    <p className="text-blue-600 font-medium mt-1"> ${product.price.toFixed(2)} </p>
                </div>
            </div>
        ) : (
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-semibold text-lg line-clamp-1">Produk tidak ditemukan</h3>
                </div>
            </div>
        )
    )
}