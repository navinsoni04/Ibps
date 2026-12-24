CREATE TABLE "success_stories" (
	"browser_id" uuid,
	"id" uuid,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"image_type" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "success_stories_pkey" PRIMARY KEY("browser_id","id")
);
