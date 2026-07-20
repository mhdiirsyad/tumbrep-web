import { relations } from "drizzle-orm/relations";
import { store, product, mapMarker, user } from "./schema";

export const productRelations = relations(product, ({one}) => ({
	store: one(store, {
		fields: [product.storeId],
		references: [store.id]
	}),
}));

export const storeRelations = relations(store, ({one, many}) => ({
	products: many(product),
	mapMarkers: many(mapMarker),
	user: one(user, {
		fields: [store.userId],
		references: [user.id]
	}),
}));

export const mapMarkerRelations = relations(mapMarker, ({one}) => ({
	store: one(store, {
		fields: [mapMarker.storeId],
		references: [store.id]
	}),
}));

export const userRelations = relations(user, ({many}) => ({
	stores: many(store),
}));