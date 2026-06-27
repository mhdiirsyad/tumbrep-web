import { pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./user";

export const store = pgTable('store', {
    id: serial().primaryKey(),
    userId: uuid('user_id').references(() => user.id, {onDelete: 'cascade'}).notNull(),
    name: text('store_name').notNull(),
    profile: text('profile_url'),
    whatsapp: text('whatsapp').notNull(),
    description: text('description'),
    createdAt: timestamp('created_at').defaultNow()
})

export type Store = typeof store.$inferSelect
export type NewStore = typeof store.$inferInsert