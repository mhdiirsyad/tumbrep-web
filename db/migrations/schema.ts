import { pgTable, serial, text, integer, foreignKey, timestamp, doublePrecision, uuid, unique, boolean, pgPolicy } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const statistic = pgTable("statistic", {
	id: serial().primaryKey().notNull(),
	category: text().notNull(),
	label: text().notNull(),
	value: integer().notNull(),
	year: integer().notNull(),
});

export const product = pgTable("product", {
	id: integer().primaryKey().notNull(),
	name: text().notNull(),
	description: text(),
	price: integer().notNull(),
	imageUrl: text("image_url").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow(),
	storeId: integer("store_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.storeId],
			foreignColumns: [store.id],
			name: "product_store_id_fkey"
		}).onDelete("cascade"),
]);

export const mapMarker = pgTable("map_marker", {
	id: serial().primaryKey().notNull(),
	storeId: integer("store_id"),
	category: text().notNull(),
	title: text().notNull(),
	lat: doublePrecision().notNull(),
	long: doublePrecision().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.storeId],
			foreignColumns: [store.id],
			name: "map_marker_store_id_store_id_fk"
		}).onDelete("set null"),
]);

export const store = pgTable("store", {
	id: serial().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	storeName: text("store_name").notNull(),
	profileUrl: text("profile_url"),
	whatsapp: text().notNull(),
	description: text(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "store_user_id_user_id_fk"
		}).onDelete("cascade"),
]);

export const user = pgTable("user", {
	id: uuid().primaryKey().notNull(),
	email: text().notNull(),
	role: text().default('merchant').notNull(),
	isVerified: boolean("is_verified").default(false),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("user_email_unique").on(table.email),
]);

export const article = pgTable("article", {
	id: serial().primaryKey().notNull(),
	title: text().notNull(),
	slug: text().notNull(),
	author: text().notNull(),
	content: text().notNull(),
	thumbnailUrl: text("thumbnail_url"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow(),
}, (table) => [
	unique("article_slug_unique").on(table.slug),
	pgPolicy("Public Article accesible for anyone", { as: "permissive", for: "select", to: ["anon"], using: sql`true` }),
]);
