CREATE TABLE "planner_recall_checks" (
	"browser_id" uuid,
	"plan_start" date,
	"day" smallint,
	"item" text,
	CONSTRAINT "planner_recall_checks_pkey" PRIMARY KEY("browser_id","plan_start","day","item")
);
