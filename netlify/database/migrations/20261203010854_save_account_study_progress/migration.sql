CREATE TABLE "account_recall_checks" (
	"owner_id" text,
	"plan_start" date,
	"day" smallint,
	"item" text,
	CONSTRAINT "account_recall_checks_pkey" PRIMARY KEY("owner_id","plan_start","day","item")
);
--> statement-breakpoint
CREATE TABLE "study_progress" (
	"owner_id" text,
	"area" text,
	"state" jsonb NOT NULL,
	"revision" integer NOT NULL,
	CONSTRAINT "study_progress_pkey" PRIMARY KEY("owner_id","area")
);
