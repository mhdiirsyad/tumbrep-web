import TourCard, { TourWithDests } from "@/components/app/tour-card"
import { Button } from "@/components/ui/button"
import { getTourPackages } from "@/lib/actions/tour-dest.action"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function AdminTourPage() {
    const { data: tours } = await getTourPackages()

    return (
        <div className="max-w-5xl mx-auto py-4 px-4 w-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-primary">Kelola Paket Wisata</h1>
                <Link href="/admin/tour/add">
                    <Button>
                        <Plus className="w-4 h-4 mr-1" /> Tambah Paket
                    </Button>
                </Link>
            </div>

            {!tours || tours.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-gray-500">Belum ada paket wisata. Tambahkan paket pertama Anda.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(tours as TourWithDests[]).map((tour) => (
                        <TourCard key={tour.id} tour={tour} isAdmin />
                    ))}
                </div>
            )}
        </div>
    )
}
