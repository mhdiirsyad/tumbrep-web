import DestinationCard, { DestinationWithLocation } from "@/components/app/destination-card"
import { Button } from "@/components/ui/button"
import { getDestinationsWithLocation } from "@/lib/actions/destination.action"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function AdminDestinationPage() {
    const { data: destinations } = await getDestinationsWithLocation()

    return (
        <div className="max-w-5xl mx-auto py-4 px-4 w-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-primary">Kelola Destinasi</h1>
                <Link href="/admin/destination/add">
                    <Button>
                        <Plus className="w-4 h-4 mr-1" /> Tambah Destinasi
                    </Button>
                </Link>
            </div>

            {!destinations || destinations.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-gray-500">Belum ada destinasi. Tambahkan destinasi pertama Anda.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(destinations as DestinationWithLocation[]).map((dest) => (
                        <DestinationCard key={dest.id} destination={dest} isAdmin={true} />
                    ))}
                </div>
            )}
        </div>
    )
}
