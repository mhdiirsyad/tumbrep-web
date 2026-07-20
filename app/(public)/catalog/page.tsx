import ProductCard from "@/components/merchant/product-card";
import { getPublicProducts } from "@/lib/actions/product.action";

export default async function CatalogProductPage() {
    const {products} = await getPublicProducts()
    return (
        <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products?.map((p) => (
                    <ProductCard key={p.product.id} product={p.product} />
                ))}
            </div>
        </div>
    )
}