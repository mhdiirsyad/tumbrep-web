import SearchPotensiComponent from "@/components/app/potensi/search-potensi";
import { Button } from "@/components/ui/button";
import { getAllPotensi } from "@/lib/actions/potensi.action";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function AdminPotensiPage() {
    const { potensi: initialPotensi } = await getAllPotensi("");
    return (
         <div className="max-w-5xl mx-auto py-4 px-4 w-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-primary">Kelola Potensi</h1>
                <Link href="/admin/potensi/add">
                    <Button>
                        <Plus className="w-4 h-4 mr-1" /> Tambah Potensi
                    </Button>
                </Link>
            </div>

            {!initialPotensi || initialPotensi.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-gray-500">Belum ada potensi. Tambahkan potensi pertama Anda.</p>
                </div>
            ) : (
                <SearchPotensiComponent initialPotensi={initialPotensi} isAdmin={true}/>
            )}
        </div>
    )
}