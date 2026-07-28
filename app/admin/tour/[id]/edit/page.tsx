import TourForm from "@/components/app/form/tour-form"
import { TourWithDests } from "@/components/app/tour-card"
import { getDestinations, getTourPackageById } from "@/lib/actions/tour-dest.action"
import { notFound } from "next/navigation"

export default async function AdminEditTourPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const tourId = Number(id)

    if (isNaN(tourId) || tourId <= 0) notFound()

    const [tourResult, destResult] = await Promise.all([
        getTourPackageById(tourId),
        getDestinations()
    ])

    if (!tourResult.success || !tourResult.data) notFound()

    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Edit Paket Wisata</h1>
            <TourForm destinations={destResult.data} tour={tourResult.data as TourWithDests} />
        </div>
    )
}
