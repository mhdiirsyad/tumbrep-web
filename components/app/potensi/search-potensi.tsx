'use client'

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { getAllPotensi } from "@/lib/actions/potensi.action";
import { Potensi } from "@/lib/db/schema";
import { Search } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import CardSkeleton from "../card-skeleton";
import PotensiCard from "./potensi-card";

export default function SearchPotensiComponent({initialPotensi, isAdmin}: {initialPotensi: Potensi[] | undefined, isAdmin?: boolean}) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Potensi[] | undefined>(initialPotensi);
    const [isLoading, setIsLoading] = useState(false);

    // Debounce: tunggu 300ms setelah user berhenti ketik baru search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.trim() === "") {
                setResults(initialPotensi);
                return;
            }

            setIsLoading(true);
            const result = await getAllPotensi(query);
            if (result.success && result.potensi) {
                setResults(result.potensi);
            } else {
                setResults([]);
            }
            setIsLoading(false);
        }, 300); // Debounce 300ms

        return () => clearTimeout(timer); // Bersihkan timer jika user ketik lagi
    }, [query, initialPotensi]);
    return (
        <div className="container mx-auto pb-4">
            <InputGroup className="mb-4!">
                <InputGroupAddon>
                    <Search className="w-5 h-5" />
                </InputGroupAddon>
                <InputGroupInput placeholder="Cari potensi..." onChange={(e) => setQuery(e.target.value)}/>
                {isLoading &&
                    <InputGroupAddon align="inline-end">
                        <Spinner className="w-5 h-5" />
                    </InputGroupAddon>
                }
            </InputGroup>
            <Suspense fallback={<CardSkeleton />}>
                {results?.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">
                            {query ? `Tidak ada potensi yang cocok dengan "${query}"` : "Tidak ada Potensi yang tersedia"}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {results?.map((potensi) => (
                            <PotensiCard key={potensi.id} potensi={potensi} isAdmin={isAdmin}/>
                        ))}
                    </div>
                )}
            </Suspense>
        </div>
    )
}