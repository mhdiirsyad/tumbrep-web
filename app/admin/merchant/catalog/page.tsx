import { getPublicProducts } from "@/lib/actions/product.action";
import SearchCatalog from "@/components/app/search-catalog";
export default async function AdminCatalogPage() {
    const { products } = await getPublicProducts()

    if (!products || products.length === 0) {
        return (
            <div className="max-w-5xl mx-auto py-12 text-center">
                <p className="text-gray-500">Katalog kosong</p>
            </div>
        )
    }

    return <SearchCatalog initialProducts={products} role="admin" />
}