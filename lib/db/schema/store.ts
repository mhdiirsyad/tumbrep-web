import { boolean, pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./user";
import { relations } from "drizzle-orm";
import { product } from "./product";
import { mapMarker } from "./map-marker";

export const store = pgTable('store', {
    id: serial().primaryKey(),
    userId: uuid('user_id').references(() => user.id, {onDelete: 'cascade'}).notNull(),
    name: text('store_name').notNull(),
    profile: text('profile_url'),
    whatsapp: text('whatsapp').notNull(),
    is_verified: boolean('is_verified').default(false),
    description: text('description'),
    createdAt: timestamp('created_at').defaultNow()
})

export const StoreRelations = relations(store, ({one, many}) => ({
    user: one(user, {
        fields: [store.userId],
        references: [user.id]
    }),
    products: many(product),
    location: many(mapMarker)
}))

export type Store = typeof store.$inferSelect
export type NewStore = typeof store.$inferInsert