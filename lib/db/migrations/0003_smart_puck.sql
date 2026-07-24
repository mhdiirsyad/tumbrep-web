CREATE TABLE "destination" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"imageUrl" text,
	"is_active" text DEFAULT 'true'
);
--> statement-breakpoint
CREATE TABLE "tour" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"price" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tour_dest" (
	"tourId" integer NOT NULL,
	"destId" integer NOT NULL,
	CONSTRAINT "tour_dest_tourId_destId_pk" PRIMARY KEY("tourId","destId")
);
--> statement-breakpoint
ALTER TABLE "map_marker" ADD COLUMN "destinationId" integer;--> statement-breakpoint
ALTER TABLE "tour_dest" ADD CONSTRAINT "tour_dest_tourId_tour_id_fk" FOREIGN KEY ("tourId") REFERENCES "public"."tour"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tour_dest" ADD CONSTRAINT "tour_dest_destId_destination_id_fk" FOREIGN KEY ("destId") REFERENCES "public"."destination"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "map_marker" ADD CONSTRAINT "map_marker_destinationId_destination_id_fk" FOREIGN KEY ("destinationId") REFERENCES "public"."destination"("id") ON DELETE cascade ON UPDATE no action;