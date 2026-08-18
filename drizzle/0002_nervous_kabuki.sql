CREATE TABLE `admin_collaborators` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`name` varchar(255) NOT NULL,
	`addedBy` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `admin_collaborators_id` PRIMARY KEY(`id`),
	CONSTRAINT `admin_collaborators_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `custom_clips` (
	`id` int AUTO_INCREMENT NOT NULL,
	`platform` varchar(32) NOT NULL,
	`title` text NOT NULL,
	`url` text NOT NULL,
	`thumbnail` text,
	`duration` varchar(16),
	`date` varchar(64) NOT NULL,
	`category` varchar(32),
	`description` text,
	`metricLabel` varchar(32) NOT NULL,
	`metricValue` int NOT NULL,
	`createdBy` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `custom_clips_id` PRIMARY KEY(`id`)
);
