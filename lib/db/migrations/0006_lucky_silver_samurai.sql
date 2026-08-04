CREATE TABLE "potensi" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"img_url" text,
	"description" text NOT NULL,
	CONSTRAINT "potensi_slug_unique" UNIQUE("slug")
);
