import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { store } from "./store";

export const product = pgTable('product', {
    id: serial('id').primaryKey(),
    storeId: integer('store_id').references(() => store.id, {onDelete: 'cascade'}).notNull(),
    name: text('name').notNull(),
    description: text('description'),
    price: integer('price').notNull(),
    imageUrl: text('image_url').notNull(),
    createdAt: timestamp('created_at').defaultNow()
})

export type Product = typeof product.$inferSelect
export type NewProduct = typeof product.$inferInsert