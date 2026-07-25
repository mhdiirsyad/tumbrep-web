import AppMap, { AppMapMarkerData } from "@/components/app/app-map";
import { Card } from "@/components/ui/card";
import { getAllMarkers } from "@/lib/actions/map.action";

export const metadata = {
    title: "Tumbrep | Peta Desa",
    description: "Peta UMKM dan destinasi wisata desa",
}

export default async function MyMap() {
    const { data: markers } = await getAllMarkers()

    // Bentuk terpadu untuk AppMap: UMKM & destinasi wisata
    const mapMarkers: AppMapMarkerData[] = (markers ?? [])
        .filter((m) => m.store || m.destination) // marker orphan tidak ditampilkan
        .map((m) => ({
            id: m.marker.id,
            lat: m.marker.lat,
            long: m.marker.long,
            category: m.marker.category,
            title: m.marker.title,
            description: m.destination?.description ?? m.store?.description,
            imageUrl: m.destination?.imageUrl ?? m.store?.profile,
            href: m.store ? `/catalog?store=${m.store.id}` : undefined,
            hrefLabel: m.store ? 'Lihat Katalog' : undefined,
        }))

    return (
        <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            <div className="text-center">
                <h1 className="font-bold text-2xl text-primary">Peta Desa</h1>
                <h2 className="text-lg text-on-secondary-fixed font-medium">Jelajahi lokasi UMKM dan destinasi wisata di desa kami.</h2>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6">
                <span className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <span className="size-4 rounded-full bg-secondary border-2 border-white shadow-sm" />
                    UMKM
                </span>
                <span className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <span className="size-4 rounded-full bg-primary border-2 border-white shadow-sm" />
                    Destinasi Wisata
                </span>
            </div>

            <Card className="h-[70vh] p-0 overflow-hidden border-outline-variant">
                <AppMap markers={mapMarkers} />
            </Card>
        </div>
    );
}
