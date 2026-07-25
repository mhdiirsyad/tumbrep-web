import { relations } from "drizzle-orm";
import { pgTable, serial, text } from "drizzle-orm/pg-core";
import { mapMarker } from "./map-marker";
import { tourDestination } from "./tour-destination";

export const destination = pgTable('destination', {
    id: serial('id').primaryKey(),
    slug: text().unique().notNull(),
    name: text('name').notNull(),
    description: text('description').notNull(),
    imageUrl: text(),
    isActive: text('is_active').default('true'),
})

export const DestinationRelations = relations(destination, ({one, many}) => ({
    location: one(mapMarker),
    tourDests: many(tourDestination)
}))

export type Destination = typeof destination.$inferSelect
export type NewDestination = typeof destination.$inferInsert