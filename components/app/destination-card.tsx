import Image from "next/image"
import Link from "next/link"
import { MapPin, MountainSnow } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Destination } from "@/lib/db/schema/destination"
import { MapMarker } from "@/lib/db/schema/map-marker"
import DeleteDialogButton from "@/components/app/delete-dialog-button"

export type DestinationWithLocation = Destination & { location: MapMarker | null }

interface DestinationCardProps {
    destination: DestinationWithLocation
    isAdmin?: boolean
}

/**
 * Kartu destinasi untuk halaman admin (Edit + Hapus).
 */
export default function DestinationCard({ destination, isAdmin }: DestinationCardProps) {
    return (
        <Card className="w-full gap-4 overflow-hidden pt-0 h-full">
            <div className="relative aspect-video w-full bg-surface-container">
                {destination.imageUrl ? (
                    <Image
                        src={destination.imageUrl}
                        alt={destination.name}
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
                <CardTitle className="line-clamp-1 text-lg font-bold">{destination.name}</CardTitle>
                <CardDescription className="line-clamp-2">{destination.description}</CardDescription>
                {destination.location ? (
                    <Badge variant="secondary" className="w-fit mt-1">
                        <MapPin className="w-3 h-3" />
                        {destination.location.lat.toFixed(5)}, {destination.location.long.toFixed(5)}
                    </Badge>
                ) : (
                    <Badge variant="outline" className="w-fit mt-1 text-error">
                        <MapPin className="w-3 h-3" />
                        Belum ada titik lokasi
                    </Badge>
                )}
            </CardHeader>

            {isAdmin && (
                <CardFooter>
                    <div className="w-full flex gap-2 justify-end">
                        <Link href={`/admin/destination/${destination.id}/edit`}>
                            <Button variant="outline" size="sm">Edit</Button>
                        </Link>
                        <DeleteDialogButton id={destination.id} name={destination.name} type="destination" />
                    </div>
                </CardFooter>
            )}
        </Card>
    )
}
