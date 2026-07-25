ALTER TABLE "destination" ADD COLUMN "slug" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tour" ADD COLUMN "slug" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tour" ADD COLUMN "description" text NOT NULL;--> statement-breakpoint
ALTER TABLE "tour" ADD COLUMN "createdAt" timestamp DEFAULT now();--> statement-breakpoint
ALTER TABLE "destination" ADD CONSTRAINT "destination_slug_unique" UNIQUE("slug");