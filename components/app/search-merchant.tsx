'use client'

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ChevronDown, Search, VerifiedIcon, X } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { Store } from "@/lib/db/schema";
import { getAllMerchants } from "@/lib/actions/admin.action";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import CardSkeleton from "./card-skeleton";

export default function SearchMerchant({ initialMerchants }: { initialMerchants: { stores: Store, productCount: number }[] | undefined }) {
    const [query, setQuery] = useState({
        name: "",
        status: undefined as boolean | undefined
    });
    const [results, setResults] = useState<{ stores: Store, productCount: number }[] | undefined>(initialMerchants);
    const [isLoading, setIsLoading] = useState(false);

    // Debounce: tunggu 300ms setelah user berhenti ketik baru search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.name.trim() === "" && query.status === undefined) {
                setResults(initialMerchants);
                return;
            }

            setIsLoading(true);
            const result = await getAllMerchants(query.name, query.status);
            if (result?.success && result.data) {
                setResults(result.data);
            } else {
                setResults([]);
            }
            setIsLoading(false);
        }, 300); // Debounce 300ms

        return () => clearTimeout(timer); // Bersihkan timer jika user ketik lagi
    }, [query, initialMerchants]);

    return (
        <div className="max-w-5xl mx-auto py-4 w-full">
            {/* Search Bar */}
            <div className="mb-6 w-full px-4">
                <InputGroup className="border-2 border-primary">
                    <InputGroupInput
                        type="text"
                        placeholder="Cari merchant..."
                        value={query.name}
                        onChange={(e) => setQuery({ ...query, name: e.target.value })}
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
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button>
                            <ChevronDown className="w-5 h-5" />
                            {query.status === undefined ? "Semua" : query.status ? "Terverifikasi" : "Belum Terverifikasi"}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuLabel>Status Toko</DropdownMenuLabel>
                        <DropdownMenuSeparator />

                        {/* 1. Ganti menjadi DropdownMenuRadioGroup */}
                        <DropdownMenuRadioGroup
                            value={query.status === undefined ? "undefined" : query.status.toString()}
                            onValueChange={(value) => {
                                if (value === "undefined") {
                                    setQuery({ ...query, status: undefined });
                                } else {
                                    // Mengubah string "true"/"false" kembali menjadi boolean asli
                                    setQuery({ ...query, status: value === "true" });
                                }
                            }}
                        >
                            {/* 2. Ganti menjadi DropdownMenuRadioItem dan gunakan atribut 'value' */}
                            <DropdownMenuRadioItem value="undefined">Semua</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="true">Terverifikasi</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="false">Belum Terverifikasi</DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Grid Produk */}
            <Suspense fallback={<CardSkeleton />}>
                {results?.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">
                            {query.name ? `Tidak ada merchant yang cocok dengan "${query.name}"` : "Tidak ada merchant"}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {results?.map((merchant) => (
                            <Link key={merchant.stores.id} href={`/admin/merchant/${merchant.stores.id}`}>
                                <Card className="flex flex-col gap-4">
                                    <CardContent className="flex flex-col gap-2 items-center justify-center">
                                        <Avatar className="w-24 h-24">
                                            <AvatarImage src={merchant.stores.profile || 'default.png'} alt="Profile" />
                                        </Avatar>
                                        <div className="flex flex-row flex-wrap items-center justify-center gap-2">
                                            <p className="font-semibold text-xl">{merchant.stores.name}</p>
                                            <Badge variant={merchant.stores.is_verified ? "default" : "destructive"}>
                                                {merchant.stores.is_verified ? (
                                                    <>
                                                        <VerifiedIcon />
                                                        Verified
                                                    </>
                                                ) : (
                                                    <>
                                                        <X />
                                                        Not Verified
                                                    </>
                                                )}
                                            </Badge>
                                        </div>
                                        <p className="text-gray-500">{merchant.productCount} produk</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </Suspense>
        </div>
    );
}
