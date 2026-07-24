import { integer, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { tour } from "./tour";
import { destination } from "./destination";
import { relations } from "drizzle-orm";

export const tourDestination = pgTable('tour_dest', 
    {
        tourId: integer().notNull().references(() => tour.id),
        destId: integer().notNull().references(() => destination.id)
    }, 
    (t) => [primaryKey({columns: [t.tourId, t.destId]})]
)

export const tourDestRelation = relations(tourDestination, ({one}) => ({
    tours: one(tour, {
        fields: [tourDestination.tourId],
        references: [tour.id]
    }),
    dests: one(destination, {
        fields: [tourDestination.destId],
        references: [destination.id]
    })
}))

export type TourDest = typeof tourDestination.$inferSelect