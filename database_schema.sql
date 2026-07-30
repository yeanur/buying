-- MySQL Database Schema for Madinah Used Furniture Website
-- Import this SQL file directly into phpMyAdmin or MySQL Workbench

-- 1. Site Settings Table
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `companyName` VARCHAR(255) NOT NULL,
  `phoneNumber` VARCHAR(50) NOT NULL,
  `phoneInt` VARCHAR(50) NOT NULL,
  `whatsappUrl` TEXT NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `logoUrl` LONGTEXT,
  `facebookUrl` TEXT,
  `youtubeUrl` TEXT,
  `xUrl` TEXT,
  `instagramUrl` TEXT,
  `instagramHandle` VARCHAR(100),
  `instagramFollowers` VARCHAR(50),
  `instagramPostsCount` VARCHAR(50),
  `developerCredit` VARCHAR(255),
  `isMaintenanceMode` TINYINT(1) DEFAULT 0,
  `maintenanceMessage` TEXT,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default site settings
INSERT INTO `site_settings` (`id`, `companyName`, `phoneNumber`, `phoneInt`, `whatsappUrl`, `email`, `logoUrl`, `facebookUrl`, `youtubeUrl`, `xUrl`, `instagramUrl`, `instagramHandle`, `instagramFollowers`, `instagramPostsCount`, `developerCredit`, `isMaintenanceMode`, `maintenanceMessage`) 
VALUES (1, 'محلات المدينة للأثاث المستعمل', '0531218591', '966531218591', 'https://wa.me/966531218591', 'Info@madinahusedfurniture.com', '', 'https://www.facebook.com/shiraalathath', 'https://www.youtube.com/@buysfurnitures', 'https://x.com/furnituresbuy', 'https://www.instagram.com/buysfurniture/', 'buysfurniture', '2,644', '878', 'Crafted by Kodaru', 0, 'الموقع قيد الصيانة حالياً لتقديم خدمة أفضل وميزات جديدة. سنعود قريباً!')
ON DUPLICATE KEY UPDATE `id`=`id`;

-- 2. Services Table
CREATE TABLE IF NOT EXISTS `services` (
  `id` VARCHAR(100) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `shortDescription` TEXT NOT NULL,
  `iconName` VARCHAR(100) NOT NULL,
  `fullDescription` LONGTEXT,
  `imageUrl` LONGTEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Instagram Posts Table
CREATE TABLE IF NOT EXISTS `instagram_posts` (
  `id` BIGINT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `imageUrl` LONGTEXT NOT NULL,
  `likes` VARCHAR(50) DEFAULT '0',
  `comments` VARCHAR(50) DEFAULT '0',
  `postUrl` TEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. FAQs Table
CREATE TABLE IF NOT EXISTS `faqs` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `question` TEXT NOT NULL,
  `answer` TEXT NOT NULL,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Testimonials Table
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` VARCHAR(100) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `text` TEXT NOT NULL,
  `rating` INT DEFAULT 5,
  `date` VARCHAR(100),
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Clients & Admins Table
CREATE TABLE IF NOT EXISTS `clients` (
  `id` VARCHAR(100) PRIMARY KEY,
  `clientName` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100),
  `status` ENUM('active', 'suspended') DEFAULT 'active',
  `createdAt` DATE,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default client admin account
INSERT INTO `clients` (`id`, `clientName`, `email`, `password`, `phone`, `status`, `createdAt`)
VALUES ('client-1', 'محلات المدينة للأثاث المستعمل', 'client@madinahusedfurniture.com', 'client123', '0531218591', 'active', '2026-01-15')
ON DUPLICATE KEY UPDATE `id`=`id`;

-- Auto-Upgrade existing table column sizes if already imported before
ALTER TABLE `services` MODIFY COLUMN `imageUrl` LONGTEXT;
ALTER TABLE `site_settings` MODIFY COLUMN `logoUrl` LONGTEXT;
ALTER TABLE `instagram_posts` MODIFY COLUMN `imageUrl` LONGTEXT;
