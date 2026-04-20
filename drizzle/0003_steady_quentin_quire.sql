CREATE TABLE "user_camp_profiles" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "user_camp_profiles_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"level" integer DEFAULT 1 NOT NULL,
	"level_title" varchar(255) DEFAULT 'Mago do Codigo' NOT NULL,
	"rank_label" varchar(255) DEFAULT 'Liga Neon' NOT NULL,
	"streak_days" integer DEFAULT 1 NOT NULL,
	"xp_current" integer DEFAULT 0 NOT NULL,
	"xp_target" integer DEFAULT 1500 NOT NULL,
	"bonus_xp" integer DEFAULT 120 NOT NULL,
	"active_quest_chapter" varchar(255) DEFAULT 'Capitulo 3' NOT NULL,
	"active_quest_title" varchar(255) DEFAULT 'Reino React Native' NOT NULL,
	"active_quest_description" varchar(1024) DEFAULT 'Finalize os componentes interativos desta jornada para abrir a proxima arena e coletar experiencia extra.' NOT NULL,
	"active_quest_progress" integer DEFAULT 60 NOT NULL,
	"active_quest_reward_label" varchar(255) DEFAULT 'Recompensa' NOT NULL,
	"active_quest_reward_value" varchar(255) DEFAULT '100 XP' NOT NULL,
	"active_quest_visual_key" varchar(64) DEFAULT 'open-book' NOT NULL,
	"active_quest_reward_visual_key" varchar(64) DEFAULT 'crystal' NOT NULL,
	"daily_bounties" jsonb NOT NULL,
	"realms" jsonb NOT NULL,
	"trophies" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_camp_profiles" ADD CONSTRAINT "user_camp_profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "user_camp_profiles_user_id_unique" ON "user_camp_profiles" USING btree ("user_id");