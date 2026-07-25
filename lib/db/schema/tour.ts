import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { tourDestination } from "./tour-destination";

export const tour = pgTable('tour', {
    id: serial().primaryKey(),
    name: text().notNull(),
    slug: text().notNull(),
    price: integer().notNull(),
    description: text().notNull(),
    createdAt: timestamp().defaultNow()
})

export const tourRelation = relations(tour, ({many}) => ({
    tourDests: many(tourDestination)
}))

export type Tour = typeof tour.$inferSelect
export type NewTour = typeof tour.$inferInsert