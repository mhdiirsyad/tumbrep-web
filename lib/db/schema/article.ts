import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const article = pgTable('article', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    slug: text('slug').notNull().unique(),
    author: text('author').notNull(),
    content: text('content').notNull(),
    thumbnailUrl: text('thumbnail_url'),
    createdAt: timestamp('created_at').defaultNow()
})

export type Article = typeof article.$inferSelect
export type NewArticle = typeof article.$inferInsert