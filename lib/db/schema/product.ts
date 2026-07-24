import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { store } from "./store";
import { relations } from "drizzle-orm";
import { mapMarker } from "./map-marker";

export const product = pgTable('product', {
    id: integer().primaryKey().generatedAlwaysAsIdentity({name: "product_id", startWith: 1, increment: 1}),
    storeId: integer('store_id').references(() => store.id, {onDelete: 'cascade'}).notNull(),
    name: text('name').notNull(),
    description: text('description'),
    price: integer('price').notNull(),
    imageUrl: text('image_url').notNull(),
    // is_verified: boolean('is_verified').default(false),
    createdAt: timestamp('created_at').defaultNow()
})

export const ProductRelations = relations(product, ({one}) => ({
    store: one(store, {
        fields: [product.storeId],
        references: [store.id]
    }),
    location: one(mapMarker)
}))

export type Product = typeof product.$inferSelect
export type NewProduct = typeof product.$inferInsert