'use client'
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { MapPin, Navigation } from "lucide-react";
import { Map, MapControls, MapMarker, MapRef, MarkerContent } from "../ui/map";

const DEFAULT_LNG = 109.815260;
const DEFAULT_LAT = -7.056659;

interface LocationPickerProps {
    onLocationChange: (lng: number, lat: number) => void
}
export default function LocationPicker({ onLocationChange }: LocationPickerProps) {
    const mapRef = useRef<MapRef>(null);
    const [viewState, setViewState] = useState({
        center: [DEFAULT_LNG, DEFAULT_LAT] as [number, number],
        zoom: 15
    })

    const [markerPos, setMarkerPos] = useState({
        longitude: DEFAULT_LNG,
        latitude: DEFAULT_LAT,
    })

    const [isLocating, setIsLocating] = useState(false)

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
                console.log(latitude, longitude)
                onLocationChange(longitude, latitude)
                setIsLocating(false)
            }, (error) => {
                console.error("Gagal mendapatkan lokasi: ", error)
                setIsLocating(false)
            }, {
                enableHighAccuracy: true,
                timeout: 10000,
            })
        }
    }, [onLocationChange])

    // useEffect(() => {
    //     const timeoutId = window.setTimeout(() => {
    //         locateUser()
    //     }, 3000)

    //     return () => window.clearTimeout(timeoutId)
    // }, [locateUser])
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
                <label className="text-sm font-medium">Titik Lokasi Usaha</label>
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
                    styles={{ light: "https://tiles.openfreemap.org/styles/liberty" }}
                >
                    <MapControls position="top-right" />
                    
                    {/* Marker yang bisa di-drag */}
                    <MapMarker
                        longitude={markerPos.longitude}
                        latitude={markerPos.latitude}
                        draggable
                        onDrag={(lngLat) => {
                            setMarkerPos({ longitude: lngLat.lng, latitude: lngLat.lat });
                            onLocationChange(lngLat.lat, lngLat.lng);
                        }}
                    >
                        <MarkerContent>
                            <div className="cursor-move">
                                <MapPin className="text-red-600 w-8 h-8 -mb-1" fill="currentColor" />
                            </div>
                        </MarkerContent>
                    </MapMarker>
                </Map>
            </div>
            </div>
    )
}

