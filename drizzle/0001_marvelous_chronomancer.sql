CREATE TABLE `accounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`accountNumber` varchar(20) NOT NULL,
	`accountType` enum('checking','savings','investment','business') DEFAULT 'checking',
	`currency` varchar(3) DEFAULT 'UZS',
	`balance` decimal(15,2) DEFAULT '0',
	`accountStatus` enum('active','frozen','closed') DEFAULT 'active',
	`interestRate` decimal(5,2) DEFAULT '0',
	`monthlyFee` decimal(8,2) DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `accounts_id` PRIMARY KEY(`id`),
	CONSTRAINT `accounts_accountNumber_unique` UNIQUE(`accountNumber`)
);
--> statement-breakpoint
CREATE TABLE `beneficiaries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(100) NOT NULL,
	`accountNumber` varchar(20) NOT NULL,
	`bankName` varchar(100),
	`relationship` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `beneficiaries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `bills` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`billType` enum('electricity','water','internet','mobile','insurance','other') DEFAULT 'other',
	`provider` varchar(100) NOT NULL,
	`billAmount` decimal(15,2) NOT NULL,
	`dueDate` datetime,
	`billStatus` enum('pending','paid','overdue','cancelled') DEFAULT 'pending',
	`reference` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bills_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`accountId` int NOT NULL,
	`userId` int NOT NULL,
	`cardNumber` varchar(16) NOT NULL,
	`cardType` enum('debit','credit','prepaid') DEFAULT 'debit',
	`cardBrand` enum('visa','mastercard','uzcard','humo') DEFAULT 'visa',
	`expiryDate` varchar(5) NOT NULL,
	`cvv` varchar(4) NOT NULL,
	`cardholderName` varchar(100) NOT NULL,
	`isVirtual` boolean DEFAULT false,
	`cardStatus` enum('active','blocked','expired','closed') DEFAULT 'active',
	`dailyLimit` decimal(15,2) DEFAULT '5000000',
	`monthlyLimit` decimal(15,2) DEFAULT '50000000',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cards_id` PRIMARY KEY(`id`),
	CONSTRAINT `cards_cardNumber_unique` UNIQUE(`cardNumber`)
);
--> statement-breakpoint
CREATE TABLE `deposits` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`accountId` int NOT NULL,
	`depositAmount` decimal(15,2) NOT NULL,
	`interestRate` decimal(5,2) NOT NULL,
	`depositTerm` int NOT NULL,
	`maturityDate` datetime,
	`totalReturn` decimal(15,2) NOT NULL,
	`depositStatus` enum('active','matured','withdrawn','cancelled') DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `deposits_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `investments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`investmentType` enum('stocks','bonds','mutual_funds','crypto','gold') DEFAULT 'stocks',
	`symbol` varchar(20) NOT NULL,
	`quantity` decimal(15,4) NOT NULL,
	`purchasePrice` decimal(15,2) NOT NULL,
	`currentPrice` decimal(15,2) NOT NULL,
	`totalInvested` decimal(15,2) NOT NULL,
	`currentValue` decimal(15,2) NOT NULL,
	`gainLoss` decimal(15,2) NOT NULL,
	`gainLossPercent` decimal(5,2) NOT NULL,
	`purchaseDate` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `investments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loanPayments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`loanId` int NOT NULL,
	`paymentAmount` decimal(15,2) NOT NULL,
	`principalPaid` decimal(15,2) NOT NULL,
	`interestPaid` decimal(15,2) NOT NULL,
	`paymentStatus` enum('pending','completed','failed') DEFAULT 'pending',
	`paymentDate` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `loanPayments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`loanAmount` decimal(15,2) NOT NULL,
	`principalAmount` decimal(15,2) NOT NULL,
	`interestRate` decimal(5,2) NOT NULL,
	`loanTerm` int NOT NULL,
	`monthlyPayment` decimal(15,2) NOT NULL,
	`totalPayment` decimal(15,2) NOT NULL,
	`paidAmount` decimal(15,2) DEFAULT '0',
	`loanStatus` enum('pending','approved','active','completed','defaulted') DEFAULT 'pending',
	`startDate` datetime,
	`endDate` datetime,
	`nextPaymentDate` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `loans_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loginHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`ipAddress` varchar(45),
	`deviceInfo` text,
	`loginStatus` enum('success','failed') DEFAULT 'success',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `loginHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(200) NOT NULL,
	`message` text,
	`type` enum('transaction','alert','offer','security','system') DEFAULT 'system',
	`isRead` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `transactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fromAccountId` int,
	`toAccountId` int,
	`fromUserId` int,
	`toUserId` int,
	`amount` decimal(15,2) NOT NULL,
	`currency` varchar(3) DEFAULT 'UZS',
	`transactionType` enum('transfer','deposit','withdrawal','payment','refund','fee','interest') DEFAULT 'transfer',
	`description` text,
	`status` enum('pending','completed','failed','cancelled') DEFAULT 'pending',
	`reference` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `transactions_id` PRIMARY KEY(`id`),
	CONSTRAINT `transactions_reference_unique` UNIQUE(`reference`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `avatar` text;--> statement-breakpoint
ALTER TABLE `users` ADD `address` text;--> statement-breakpoint
ALTER TABLE `users` ADD `city` varchar(100);--> statement-breakpoint
ALTER TABLE `users` ADD `country` varchar(100);--> statement-breakpoint
ALTER TABLE `users` ADD `dateOfBirth` datetime;--> statement-breakpoint
ALTER TABLE `users` ADD `accountStatus` enum('active','suspended','closed') DEFAULT 'active';--> statement-breakpoint
ALTER TABLE `users` ADD `kycStatus` enum('pending','verified','rejected') DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_email_unique` UNIQUE(`email`);