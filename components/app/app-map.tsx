import { FeatureCollection } from "geojson";
import { useMemo } from "react";
import { Map, MapControls, MapGeoJSON, MapMarker, MarkerContent, MarkerPopup } from "../ui/map";
import { MapMarker as Makers, Store } from "@/lib/db/schema";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const CENTER_COORDINATES = [109.815260, -7.056659];
const mapStyle = "https://tiles.openfreemap.org/styles/liberty"

export default function AppMap({ markers }: { markers: { marker: Makers, store: Store | null }[] | undefined }) {
    const area: FeatureCollection = useMemo(() => ({
        type: "FeatureCollection",
        features: [
            {
                type: "Feature",
                properties: {},
                geometry: {
                    type: "Polygon",
                    coordinates: [
                        [
                            [109.809379, -7.046620],
                            [109.810121, -7.046716],
                            [109.811352, -7.048220],
                            [109.812467, -7.048129],
                            [109.814071, -7.047572],
                            [109.814036, -7.048057],
                            [109.815004, -7.048263],
                            [109.815538, -7.047934],
                            [109.816492, -7.047827],
                            [109.817800, -7.048520],
                            [109.818018, -7.048402],
                            [109.819501, -7.049606],
                            [109.821180, -7.048482],
                            [109.829962, -7.048756],
                            [109.837756, -7.052946],
                            [109.836387, -7.053069],
                            [109.831500, -7.059727],
                            [109.827842, -7.062997],
                            [109.825856, -7.063482],
                            [109.825115, -7.063377],
                            [109.819680, -7.066006],
                            [109.815716, -7.064651],
                            [109.815697, -7.065288],
                            [109.814862, -7.066612],
                            [109.815027, -7.068110],
                            [109.815243, -7.068887],
                            [109.814858, -7.069497],
                            [109.813267, -7.069724],
                            [109.812135, -7.070274],
                            [109.811966, -7.071554],
                            [109.809846, -7.072534],
                            [109.809737, -7.073228],
                            [109.805496, -7.072128],
                            [109.804068, -7.071874],
                            [109.803836, -7.071221],
                            [109.802892, -7.071045],
                            [109.801621, -7.069792],
                            [109.798919, -7.068540],
                            [109.797844, -7.068883],
                            [109.798097, -7.066972],
                            [109.797508, -7.066016],
                            [109.796584, -7.065392],
                            [109.796049, -7.062437],
                            [109.798032, -7.061121],
                            [109.795556, -7.058778],
                            [109.798972, -7.057213],
                            [109.798986, -7.056951],
                            [109.797870, -7.055614],
                            [109.797523, -7.054564],
                            [109.797477, -7.051668],
                            [109.798150, -7.051080],
                            [109.798731, -7.051001],
                            [109.798902, -7.050153],
                            [109.798070, -7.048773],
                            [109.799369, -7.047834],
                            [109.799289, -7.047495],
                            [109.801045, -7.047167],
                            [109.801808, -7.047710],
                            [109.803438, -7.047800],
                            [109.806458, -7.048931],
                            [109.808304, -7.047223],
                            [109.808513, -7.047433],
                            [109.808914, -7.047350],
                        ]
                    ]
                }
            }
        ]
    }), []);

    return (
        <Map
            center={[CENTER_COORDINATES[0], CENTER_COORDINATES[1]]}
            zoom={14}
            // pitch={60}
            projection={{ type: 'globe' }}
            styles={{ light: mapStyle, dark: mapStyle }}
        >
            {markers && markers.map((marker) => (
                <MapMarker
                    key={marker.marker.id}
                    longitude={marker.marker.lat}
                    latitude={marker.marker.long}
                >
                    <MarkerContent>
                        <div className="size-5 cursor-pointer rounded-full border-2 border-white bg-rose-500 shadow-lg transition-transform hover:scale-110" />
                    </MarkerContent>
                    <MarkerPopup className="w-64 p-0 rounded-xl!">
                        <Card className="mx-auto w-full overflow-hidden p-2" size="sm">
                            {/* <div className="relative aspect-square w-full">
                                <Image
                                    src={marker.store?.imageUrl}
                                    alt={marker.store?.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover w-auto h-auto"
                                />
                            </div> */}
                            <CardHeader>
                                <Badge>{marker.marker.category.toLocaleUpperCase()}</Badge>
                                <CardTitle className="line-clamp-1 font-semibold">{marker.marker.title}</CardTitle>
                                {marker.store && (
                                    <>
                                        <CardDescription className="line-clamp-2 flex items-center gap-1 text-secondary text-xs font-medium">
                                            {marker.store?.description}
                                        </CardDescription>
                                        <Separator className="mt-2" />
                                    </>
                                )}
                            </CardHeader>
                            <CardFooter>
                                <Button size="sm" variant="outline" className="w-full p-0">
                                    <Link
                                    href={`/admin/merchant/catalog/${marker.store?.id}`}
                                    className="w-full text-center text-sm text-white bg-primary hover:bg-primary/90 focus:ring-4 focus:outline-none focus:ring-primary/50 rounded-lg px-5 py-2.5 transition-all"
                                >
                                    Lihat Detail Toko
                                </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    </MarkerPopup>
                </MapMarker>
            ))}
            <MapControls />
            <MapGeoJSON
                data={area}
                fillPaint={false}
                linePaint={{ "line-color": "#2563eb", "line-width": 2 }}
            />
        </Map>
    )
}