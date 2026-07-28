import TourForm from "@/components/app/form/tour-form"
import { getDestinations } from "@/lib/actions/tour-dest.action"

export default async function AdminAddTourPage() {
    const { data: destinations } = await getDestinations()

    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Tambah Paket Wisata</h1>
            <TourForm destinations={destinations} />
        </div>
    )
}
