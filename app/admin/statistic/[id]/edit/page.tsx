import StatisticForm from "@/components/app/form/statistic-form"
import { getStatisticById } from "@/lib/actions/statistic.action"
import { notFound } from "next/navigation"

export default async function AdminEditStatisticPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const statisticId = Number(id)

    if (isNaN(statisticId) || statisticId <= 0) notFound()

    const result = await getStatisticById(statisticId)
    if (!result.success || !result.data) notFound()

    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Edit Statistik</h1>
            <StatisticForm statistic={result.data} />
        </div>
    )
}
