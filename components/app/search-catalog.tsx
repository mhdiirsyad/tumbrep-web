'use client'

import { getPublicProductbyName } from "@/lib/actions/product.action";
import { Product } from "@/lib/db/schema/product";
import ProductCard from "@/components/merchant/product-card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Search } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { Store as Merchant } from "@/lib/db/schema/store";
import CardSkeleton from "./card-skeleton";

interface SearchCatalogProps {
    initialProducts: { product: Product; store?: Merchant }[],
    role?: 'admin' | 'merchant';
}

export default function SearchCatalog({ initialProducts, role }: SearchCatalogProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<{ product: Product; store?: Merchant }[]>(initialProducts);
    const [isLoading, setIsLoading] = useState(false);

    // Debounce: tunggu 300ms setelah user berhenti ketik baru search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.trim() === "") {
                setResults(initialProducts);
                return;
            }

            setIsLoading(true);
            const result = await getPublicProductbyName(query);
            if (result?.success && result.products) {
                setResults(result.products);
            } else {
                setResults([]);
            }
            setIsLoading(false);
        }, 300); // Debounce 300ms

        return () => clearTimeout(timer); // Bersihkan timer jika user ketik lagi
    }, [query, initialProducts]);

    return (
        <div className="container mx-auto px-4 pb-4 w-full">
            {/* Search Bar */}
            <div className="mb-6 w-full px-4">
                <InputGroup className="border-2 border-primary focus-within:border-primary focus-within:ring-1 focus-within:ring-primary rounded-lg">
                    <InputGroupInput
                        type="text"
                        placeholder="Cari produk..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        disabled={isLoading}
                    />
                    <InputGroupAddon>
                        {isLoading ? (
                            <div className="animate-spin">
                                <Search className="w-5 h-5" />
                            </div>
                        ) : (
                            <Search />
                        )}
                    </InputGroupAddon>
                </InputGroup>
            </div>

            {/* Grid Produk */}
            <Suspense fallback={<CardSkeleton />}>
                {results.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">
                            {query ? `Tidak ada produk yang cocok dengan "${query}"` : "Tidak ada produk"}
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {results.map((r) => (
                            <ProductCard key={r.product.id} product={r.product} store={r.store} isAuth={false} role={role} />
                        ))}
                    </div>
                )}
            </Suspense>
        </div>
    );
}
