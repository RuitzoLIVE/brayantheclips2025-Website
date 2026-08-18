CREATE TABLE `admin_audit_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`action` varchar(32) NOT NULL,
	`clipTitle` text NOT NULL,
	`platform` varchar(32) NOT NULL,
	`adminName` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `admin_audit_logs_id` PRIMARY KEY(`id`)
);
