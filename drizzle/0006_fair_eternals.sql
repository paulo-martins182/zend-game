ALTER TABLE "courses" ADD COLUMN "creator_user_id" integer;--> statement-breakpoint
ALTER TABLE "user_camp_profiles" ADD COLUMN "daily_bounties_generated_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "user_camp_profiles" ADD COLUMN "daily_bounties_expires_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_creator_user_id_users_id_fk" FOREIGN KEY ("creator_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;