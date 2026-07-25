import { doublePrecision, integer, pgTable, serial, text } from "drizzle-orm/pg-core";
import { store } from "./store";
import { relations } from "drizzle-orm";
import { destination } from "./destination";

export const mapMarker = pgTable('map_marker', {
    id: serial('id').primaryKey(),
    storeId: integer('store_id').references(() => store.id, {onDelete: 'set null'}),
    destinationId: integer().references(() => destination.id, {onDelete: 'cascade'}),
    category: text('category').notNull(),
    title: text('title').notNull(),
    lat: doublePrecision('lat').notNull(),
    long: doublePrecision('long').notNull(),
})

export const MapMakerRelation = relations(mapMarker, ({one}) => ({
    store: one(store, {
        fields: [mapMarker.storeId],
        references: [store.id],
    }),
    destination: one(destination, {
        fields: [mapMarker.destinationId],
        references: [destination.id],
    })
}))

export type MapMarker = typeof mapMarker.$inferSelect
export type NewMapMarker = typeof mapMarker.$inferInsert