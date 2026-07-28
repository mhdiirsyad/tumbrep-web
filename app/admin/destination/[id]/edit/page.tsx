import DestinationForm from "@/components/app/form/destination-form"
import { getDestinationById } from "@/lib/actions/destination.action"
import { notFound } from "next/navigation"

export default async function AdminEditDestinationPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const destinationId = Number(id)

    if (isNaN(destinationId) || destinationId <= 0) notFound()

    const result = await getDestinationById(destinationId)
    if (!result.success || !result.data) notFound()

    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Edit Destinasi</h1>
            <DestinationForm destination={result.data} />
        </div>
    )
}
