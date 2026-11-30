ALTER TABLE `profiles` ADD `terms_version` text;--> statement-breakpoint
ALTER TABLE `profiles` ADD `terms_accepted_at` integer;--> statement-breakpoint
ALTER TABLE `profiles` ADD `age_confirmed_at` integer;--> statement-breakpoint
ALTER TABLE `profiles` ADD `marketing_opt_in` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `profiles` ADD `marketing_changed_at` integer;