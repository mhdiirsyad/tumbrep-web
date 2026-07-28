import { getPublicProducts } from "@/lib/actions/product.action";
import SearchCatalog from "@/components/app/search-catalog";

export const metadata = {
    title: "Tumbrep | Katalog Produk",
    description: "Katalog produk UMKM Desa Tumbrep",
}

export default async function CatalogProductPage() {
    const { products } = await getPublicProducts()

    if (!products || products.length === 0) {
        return (
            <div className="max-w-5xl mx-auto py-12 text-center">
                <p className="text-gray-500">Katalog kosong</p>
            </div>
        )
    }

    return (
        <div>
            <div className="container mx-auto py-6 px-4 text-center">
                <h1 className="font-bold text-2xl text-primary">Katalog UMKM Desa</h1>
                <h2 className="text-lg text-on-secondary-fixed font-medium">Temukan produk - produk unggulan dari pengrajin dan pelaku usaha desa kami.</h2>
            </div>
            <SearchCatalog initialProducts={products} role={undefined} />
        </div>
    )
}