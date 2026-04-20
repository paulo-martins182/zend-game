CREATE TABLE "game_levels" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "game_levels_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"level" integer NOT NULL,
	"title" varchar(255) NOT NULL,
	"xp_required" integer NOT NULL,
	"coins_required" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "game_levels_level_unique" ON "game_levels" USING btree ("level");--> statement-breakpoint
CREATE INDEX "game_levels_xp_required_idx" ON "game_levels" USING btree ("xp_required");
