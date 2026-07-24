import Image from "next/image"
import Link from "next/link"
import { MapPin, MountainSnow } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Destination } from "@/lib/db/schema/destination"
import { Tour } from "@/lib/db/schema/tour"
import DeleteDialogButton from "@/components/app/delete-dialog-button"

export type TourWithDests = Tour & {
    tourDests: { tourId: number; destId: number; dests: Destination }[]
}

interface TourCardProps {
    tour: TourWithDests
    /** true = tampilkan aksi edit/hapus (halaman admin) */
    isAdmin?: boolean
}

/**
 * Kartu paket wisata reusable: publik (link ke detail) & admin (aksi edit/hapus).
 */
export default function TourCard({ tour, isAdmin = false }: TourCardProps) {
    const firstDestImage = tour.tourDests.find((td) => td.dests?.imageUrl)?.dests?.imageUrl

    const card = (
        <Card className="w-full gap-4 overflow-hidden pt-0 h-full">
            <div className="relative aspect-video w-full bg-surface-container">
                {firstDestImage ? (
                    <Image
                        src={firstDestImage}
                        alt={tour.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <MountainSnow className="w-10 h-10 text-outline" />
                    </div>
                )}
            </div>
            <CardHeader>
                <CardTitle className="line-clamp-1 text-lg font-bold">{tour.name}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {tour.tourDests.map((td) => (
                        <Badge key={td.destId} variant="secondary" className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {td.dests?.name}
                        </Badge>
                    ))}
                </div>
                <Separator className="my-3" />
                <p className="font-semibold text-primary text-xl">
                    Rp {tour.price.toLocaleString('id-ID')}
                    <span className="text-sm font-normal text-on-surface-variant"> / paket</span>
                </p>
            </CardContent>

            {isAdmin && (
                <CardFooter>
                    <div className="w-full flex gap-2 justify-end">
                        <Link href={`/admin/tour/${tour.id}/edit`}>
                            <Button variant="outline" size="sm">Edit</Button>
                        </Link>
                        <DeleteDialogButton id={tour.id} name={tour.name} type="tour" />
                    </div>
                </CardFooter>
            )}
        </Card>
    )

    if (!isAdmin) {
        return <Link href={`/tour/${tour.id}`} className="block h-full">{card}</Link>
    }
    return card
}
