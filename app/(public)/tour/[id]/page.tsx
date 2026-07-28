import AppMap, { AppMapMarkerData } from "@/components/app/app-map"
import { getTourPackageById } from "@/lib/actions/tour-dest.action"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, MapPin, MountainSnow } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { VILLAGE_CENTER } from "@/lib/constants/map"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Skeleton } from "@/components/ui/skeleton"
import { Suspense } from "react"

export const metadata = {
    title: "Tumbrep | Paket Wisata",
    description: "Paket wisata Desa Tumbrep",
}

const TourSkeleton = () => {
    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <Skeleton className="h-8 w-3/4 mb-3" />
            <Skeleton className="h-6 w-1/4 mb-3" />
            <Skeleton className="h-4 w-full mb-6" />

            <Skeleton className="h-6 w-1/4 mb-3" />
            <Skeleton className="h-40 w-full mb-6" />

            <Skeleton className="h-6 w-1/4 mb-3" />
            <Skeleton className="h-40 w-full mb-6" />

            <Skeleton className="h-6 w-1/4 mb-3" />
            <Skeleton className="h-[50vh] w-full mb-6" />
        </div>
    )
}

export default async function PublicTourDetailPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const tourId = Number(id)

    if (isNaN(tourId) || tourId <= 0) notFound()

    const result = await getTourPackageById(tourId)
    if (!result.success || !result.data) notFound()
    const tour = result.data

    // Marker peta dari destinasi yang punya titik lokasi
    const destMarkers: AppMapMarkerData[] = tour.tourDests
        .filter((td) => td.dests?.location)
        .map((td) => ({
            id: td.destId,
            lat: td.dests.location!.lat,
            long: td.dests.location!.long,
            category: 'wisata',
            title: td.dests.name,
            description: td.dests.description,
            imageUrl: td.dests.imageUrl,
        }))

    // Pusatkan peta ke destinasi pertama jika ada
    const mapCenter: [number, number] = destMarkers.length > 0
        ? [destMarkers[0].long, destMarkers[0].lat]
        : VILLAGE_CENTER

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <Link href="/tour" className="inline-flex items-center text-sm text-gray-500 hover:text-primary mb-6 transition-colors">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Kembali ke Paket Wisata
            </Link>

            <Suspense fallback={<TourSkeleton />}>
                <>
                    <h1 className="text-2xl md:text-3xl font-bold text-on-surface leading-tight">
                        {tour.name}
                    </h1>
                    <p className="text-2xl font-bold text-primary mt-3">
                        Rp {tour.price.toLocaleString('id-ID')}
                        <span className="text-sm font-normal text-on-surface-variant"> / paket</span>
                    </p>
                    {tour.description && (
                        <p className="text-on-surface-variant leading-relaxed whitespace-pre-line mt-4">
                            {tour.description}
                        </p>
                    )}

                    <Separator className="my-6" />

                    <Accordion type="single" collapsible className="w-full" defaultValue="destinations">
                        <AccordionItem value="destinations">
                            <AccordionTrigger>
                                <h2 className="text-lg font-semibold text-on-surface mb-4">Destinasi dalam Paket</h2>
                            </AccordionTrigger>
                            <AccordionContent>
                                {tour.tourDests.length === 0 ? (
                                    <p className="text-gray-500">Belum ada destinasi pada paket ini.</p>
                                ) : (
                                    <div className="flex flex-col gap-4">
                                        {tour.tourDests.map((td) => (
                                            <div key={td.destId} className="bg-surface rounded-xl border border-outline-variant overflow-hidden flex flex-col sm:flex-row">
                                                <div className="relative sm:w-48 h-40 sm:h-auto shrink-0 bg-surface-container">
                                                    {td.dests?.imageUrl ? (
                                                        <Image
                                                            src={td.dests.imageUrl}
                                                            alt={td.dests.name}
                                                            fill
                                                            sizes="(max-width: 640px) 100vw, 192px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex items-center justify-center h-full min-h-40">
                                                            <MountainSnow className="w-8 h-8 text-outline" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="p-4 flex flex-col gap-2">
                                                    <Badge variant="secondary" className="w-fit">
                                                        <MapPin className="w-3 h-3" />
                                                        Destinasi
                                                    </Badge>
                                                    <h3 className="font-bold text-on-surface">{td.dests?.name}</h3>
                                                    <p className="text-sm text-on-surface-variant line-clamp-3">{td.dests?.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </AccordionContent>
                        </AccordionItem>

                    </Accordion>

                    {/* Peta titik-titik destinasi */}
                    {destMarkers.length > 0 && (
                        <>
                            <Separator className="my-6" />
                            <h2 className="text-lg font-semibold text-on-surface mb-4">Lokasi Destinasi</h2>
                            <p className="text-sm text-on-surface-variant mb-3">Klik titik pada peta untuk melihat ringkasan destinasi.</p>
                            <Card className="h-[50vh] p-0 overflow-hidden border-outline-variant">
                                <AppMap markers={destMarkers} center={mapCenter} zoom={13} />
                            </Card>
                        </>
                    )}
                </>
            </Suspense>
        </div>
    )
}
