ALTER TABLE "product" DROP CONSTRAINT "product_id_store_id_fk";
--> statement-breakpoint
ALTER TABLE "product" ADD PRIMARY KEY ("id");--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "product" ADD COLUMN "store_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "product" ADD CONSTRAINT "product_store_id_store_id_fk" FOREIGN KEY ("store_id") REFERENCES "public"."store"("id") ON DELETE cascade ON UPDATE no action;