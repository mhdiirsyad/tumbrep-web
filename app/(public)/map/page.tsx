import { Map, MapControls, MapGeoJSON } from "@/components/ui/map";
import { Card } from "@/components/ui/card";
import type {FeatureCollection} from "geojson"
import { useMemo } from "react";
import AppMap from "@/components/app/app-map";
import { getAllMarkers } from "@/lib/actions/map.action";

// Example coordinates for the center of the map
export default async function MyMap() {
    const {data: markers} = await getAllMarkers()
    return (
        <Card className="h-[70vh] p-0 overflow-hidden">
            <AppMap markers={markers!} />
        </Card>
    );
}