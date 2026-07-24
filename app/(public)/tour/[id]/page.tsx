import { getTourPackageById } from "@/lib/actions/tour-dest.action"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, MapPin, MountainSnow } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function PublicTourDetailPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const tourId = Number(id)

    if (isNaN(tourId) || tourId <= 0) notFound()

    const result = await getTourPackageById(tourId)
    if (!result.success || !result.data) notFound()
    const tour = result.data

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <Link href="/tour" className="inline-flex items-center text-sm text-gray-500 hover:text-primary mb-6 transition-colors">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Kembali ke Paket Wisata
            </Link>

            <h1 className="text-2xl md:text-3xl font-bold text-on-surface leading-tight">
                {tour.name}
            </h1>
            <p className="text-2xl font-bold text-primary mt-3">
                Rp {tour.price.toLocaleString('id-ID')}
                <span className="text-sm font-normal text-on-surface-variant"> / paket</span>
            </p>

            <Separator className="my-6" />

            <h2 className="text-lg font-semibold text-on-surface mb-4">Destinasi dalam Paket</h2>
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
        </div>
    )
}
