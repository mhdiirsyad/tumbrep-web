import { integer, pgTable, serial, text } from "drizzle-orm/pg-core";

export const statistic = pgTable('statistic', {
    id: serial('id').primaryKey(),
    category: text('category').notNull(),
    label: text('label').notNull(),
    value: integer('value').notNull(),
    year: integer('year').notNull(),
})

export type Statistic = typeof statistic.$inferSelect
export type NewStatistic = typeof statistic.$inferInsert