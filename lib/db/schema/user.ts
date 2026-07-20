import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const user = pgTable('user', {
    id: uuid('id').primaryKey(),
    email: text('email').notNull().unique(),
    role: text('role').notNull().default('merchant'),
    isVerified: boolean('is_verified').default(false),
    createdAt: timestamp('created_at').notNull().defaultNow()
})

export type User = typeof user.$inferSelect;
export type NewUser = typeof user.$inferInsert;