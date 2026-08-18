CREATE TABLE `hidden_clips` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clipId` varchar(128) NOT NULL,
	`title` text NOT NULL,
	`platform` varchar(32) NOT NULL,
	`hiddenBy` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `hidden_clips_id` PRIMARY KEY(`id`),
	CONSTRAINT `hidden_clips_clipId_unique` UNIQUE(`clipId`)
);
