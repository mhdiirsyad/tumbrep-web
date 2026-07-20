import { doublePrecision, integer, pgTable, serial, text } from "drizzle-orm/pg-core";
import { store } from "./store";

export const mapMarker = pgTable('map_marker', {
    id: serial('id').primaryKey(),
    storeId: integer('store_id').references(() => store.id, {onDelete: 'set null'}),
    category: text('category').notNull(),
    title: text('title').notNull(),
    lat: doublePrecision('lat').notNull(),
    long: doublePrecision('long').notNull(),
})

export type MapMarker = typeof mapMarker.$inferSelect
export type NewMapMarker = typeof mapMarker.$inferInsert