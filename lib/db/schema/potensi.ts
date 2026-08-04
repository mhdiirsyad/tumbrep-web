import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const potensi = pgTable("potensi", {
    id: serial().primaryKey(),
    slug: text().unique().notNull(),
    title: text().notNull(),
    img_url: text(),
    description: text().notNull(),
})

export type NewPotensi = typeof potensi.$inferInsert
export type Potensi = typeof potensi.$inferSelect