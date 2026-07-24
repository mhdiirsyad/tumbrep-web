'use server'

import { and, eq } from "drizzle-orm";
import { db } from "../db";
import { mapMarker, store } from "../db/schema";

export async function getAllMarkers() {
    try {
        const markers = await db.select({
            marker: mapMarker,
            store: store
        }).from(mapMarker)
        .leftJoin(store, and(
            eq(mapMarker.storeId, store.id),
            eq(store.is_verified, true)
        ))

        return {success: true, data: markers}
    } catch (e) {
        const err = e as Error
        console.log(err.message)
        return {success: false, error: err.message}
    }
}
