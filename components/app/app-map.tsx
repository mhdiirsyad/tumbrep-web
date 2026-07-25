'use client'

import Image from "next/image";
import Link from "next/link";
import { Map, MapControls, MapGeoJSON, MapMarker, MarkerContent, MarkerPopup } from "../ui/map";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { MAP_STYLE_URL, VILLAGE_AREA, VILLAGE_CENTER } from "@/lib/constants/map";
import { MapPin, Store } from "lucide-react";

/** Bentuk marker terpadu: dipakai untuk UMKM (store) & destinasi wisata */
export type AppMapMarkerData = {
    id: string | number
    /** latitude (lat) */
    lat: number
    /** longitude (long) */
    long: number
    category: string
    title: string
    description?: string | null
    imageUrl?: string | null
    /** link tombol detail di popup (opsional) */
    href?: string
    hrefLabel?: string
}

interface AppMapProps {
    markers: AppMapMarkerData[]
    /** pusat peta [lng, lat] — default pusat desa */
    center?: [number, number]
    zoom?: number
    /** tampilkan garis batas desa */
    showBoundary?: boolean
}

/** Warna pin per kategori — pakai token palette */
function markerColorClass(category: string) {
    switch (category) {
        case 'umkm':
            return 'bg-secondary'
        case 'wisata':
            return 'bg-primary'
        default:
            return 'bg-error'
    }
}

/**
 * Peta desa reusable: halaman publik /map, detail tour, dsb.
 * Popup berisi overview (gambar, judul, deskripsi, link detail).
 */
export default function AppMap({
    markers,
    center = VILLAGE_CENTER,
    zoom = 14,
    showBoundary = true,
}: AppMapProps) {
    return (
        <Map
            center={center}
            zoom={zoom}
            projection={{ type: 'globe' }}
            styles={{ light: MAP_STYLE_URL, dark: MAP_STYLE_URL }}
        >
            {markers.map((marker) => (
                <MapMarker
                    key={`${marker.category}-${marker.id}`}
                    longitude={marker.long}
                    latitude={marker.lat}
                >
                    <MarkerContent>
                        <div className={`size-5 cursor-pointer rounded-full border-2 border-white shadow-lg transition-transform hover:scale-110 ${markerColorClass(marker.category)}`} />
                    </MarkerContent>
                    <MarkerPopup className="w-64 p-0 rounded-xl!">
                        <Card className="mx-auto w-full overflow-hidden p-2 gap-2" size="sm">
                            {marker.imageUrl && (
                                <div className="relative aspect-video w-full rounded-lg overflow-hidden">
                                    <Image
                                        src={marker.imageUrl}
                                        alt={marker.title}
                                        fill
                                        sizes="256px"
                                        className="object-cover"
                                    />
                                </div>
                            )}
                            <CardHeader>
                                <Badge variant="secondary" className="flex items-center gap-1 w-fit">
                                    {marker.category === 'umkm'
                                        ? <Store className="w-3 h-3" />
                                        : <MapPin className="w-3 h-3" />}
                                    {marker.category.toLocaleUpperCase()}
                                </Badge>
                                <CardTitle className="line-clamp-1 font-semibold">{marker.title}</CardTitle>
                                {marker.description && (
                                    <>
                                        <CardDescription className="line-clamp-3 text-xs">
                                            {marker.description}
                                        </CardDescription>
                                        <Separator className="mt-2" />
                                    </>
                                )}
                            </CardHeader>
                            {marker.href && (
                                <CardFooter>
                                    <Button size="sm" className="w-full" asChild>
                                        <Link href={marker.href}>
                                            {marker.hrefLabel ?? 'Lihat Detail'}
                                        </Link>
                                    </Button>
                                </CardFooter>
                            )}
                        </Card>
                    </MarkerPopup>
                </MapMarker>
            ))}
            <MapControls />
            {showBoundary && (
                <MapGeoJSON
                    data={VILLAGE_AREA}
                    fillPaint={false}
                    linePaint={{ "line-color": "#2a6b2c", "line-width": 2 }}
                />
            )}
        </Map>
    )
}
