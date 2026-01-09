ALTER TABLE "users" DROP CONSTRAINT "users_roll_number_unique";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "roll_number";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "role";