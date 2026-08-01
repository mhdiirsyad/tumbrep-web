'use client'
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { MapPin, Navigation } from "lucide-react";
import { Map, MapControls, MapMarker, MapRef, MarkerContent } from "../ui/map";
import { toast } from "sonner";

const DEFAULT_LNG = 109.815260;
const DEFAULT_LAT = -7.056659;
const MAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";

interface LocationPickerProps {
    /** Selalu dipanggil dengan urutan (lng, lat) */
    onLocationChange: (lng: number, lat: number) => void
    /** Posisi awal marker (mode edit) */
    initialLng?: number
    initialLat?: number
    label?: string
}

export default function LocationPicker({
    onLocationChange,
    initialLng,
    initialLat,
    label = "Titik Lokasi Usaha"
}: LocationPickerProps) {
    const mapRef = useRef<MapRef>(null);
    const startLng = initialLng ?? DEFAULT_LNG;
    const startLat = initialLat ?? DEFAULT_LAT;

    const [viewState, setViewState] = useState({
        center: [startLng, startLat] as [number, number],
        zoom: 15
    })

    const [markerPos, setMarkerPos] = useState({
        longitude: startLng,
        latitude: startLat,
    })

    const [isLocating, setIsLocating] = useState(false)

    // Sinkronkan posisi awal ke parent (agar hidden input terisi tanpa harus drag)
    const onLocationChangeRef = useRef(onLocationChange)
    useEffect(() => {
        onLocationChangeRef.current = onLocationChange
    }, [onLocationChange])
    useEffect(() => {
        onLocationChangeRef.current(startLng, startLat)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const locateUser = useCallback(() => {
        setIsLocating(true)
        if(navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords
                setViewState({
                    center: [longitude, latitude],
                    zoom: 17
                })
                setMarkerPos({
                    longitude: longitude,
                    latitude: latitude
                })
                onLocationChange(longitude, latitude)
                setIsLocating(false)
            }, () => {
                toast.error("Gagal mendeteksi lokasi. Silakan izinkan akses lokasi di browser Anda.")
                setIsLocating(false)
            }, {
                enableHighAccuracy: true,
                timeout: 10000,
            })
        }
    }, [onLocationChange])

    useEffect(() => {
        mapRef.current?.easeTo({
            center: [markerPos.longitude, markerPos.latitude],
            zoom: 17,
            duration: 1000
        })
    }, [markerPos])

    return (
        <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
                <label className="text-sm font-medium">{label}</label>
                <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                onClick={locateUser}
                disabled={isLocating}
                >
                    <Navigation className="w-4 h-4 mr-2" />
                    {isLocating ? 'Mencari...' : 'Deteksi Lokasi Saya'}
                </Button>
            </div>
            
            <p className="text-xs text-muted-foreground">
                * Anda dapat menahan dan menggeser pin merah (drag) ke lokasi yang paling tepat.
            </p>

            <div className="w-full h-75 rounded-xl overflow-hidden border shadow-sm relative">
                <Map
                    viewport={viewState}
                    onViewportChange={setViewState}
                    projection={{ type: 'globe' }} 
                    styles={{ light: MAP_STYLE, dark: MAP_STYLE }}
                >
                    <MapControls position="top-right" />
                    
                    {/* Marker yang bisa di-drag */}
                    <MapMarker
                        longitude={markerPos.longitude}
                        latitude={markerPos.latitude}
                        draggable
                        onDrag={(lngLat) => {
                            setMarkerPos({ longitude: lngLat.lng, latitude: lngLat.lat });
                            onLocationChange(lngLat.lng, lngLat.lat);
                        }}
                    >
                        <MarkerContent>
                            <div className="cursor-move">
                                <MapPin className="text-error w-8 h-8 -mb-1" fill="currentColor" />
                            </div>
                        </MarkerContent>
                    </MapMarker>
                </Map>
            </div>
            </div>
    )
}
