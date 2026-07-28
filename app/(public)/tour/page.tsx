import CardSkeleton from "@/components/app/card-skeleton"
import TourCard, { TourWithDests } from "@/components/app/tour-card"
import { getTourPackages } from "@/lib/actions/tour-dest.action"
import { Suspense } from "react"

export const metadata = {
    title: "Tumbrep | Paket Wisata",
    description: "Paket wisata yang ditawarkan desa",
}

export default async function PublicTourPage() {
    const { data: tours } = await getTourPackages()

    return (
        <div className="container mx-auto py-6 px-4">
            <div className="text-center mb-6">
                <h1 className="font-bold text-2xl text-primary">Paket Wisata Desa</h1>
                <h2 className="text-lg text-on-secondary-fixed font-medium">Jelajahi keindahan alam dan budaya desa kami.</h2>
            </div>

            <Suspense fallback={<CardSkeleton />}>
                {!tours || tours.length === 0 ? (
                    <div className="py-12 text-center">
                        <p className="text-gray-500">Belum ada paket wisata</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {(tours as TourWithDests[]).map((tour) => (
                            <TourCard key={tour.id} tour={tour} />
                        ))}
                    </div>
                )}
            </Suspense>
        </div>
    )
}
