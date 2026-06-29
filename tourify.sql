DROP DATABASE IF EXISTS `Tourify`;
CREATE DATABASE `Tourify` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `Tourify`;

-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: tourify
-- ------------------------------------------------------
-- Server version	9.3.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `activity`
--

DROP TABLE IF EXISTS `activity`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `activity` (
  `activity_id` varchar(255) NOT NULL,
  `activity_name` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`activity_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity`
--

LOCK TABLES `activity` WRITE;
/*!40000 ALTER TABLE `activity` DISABLE KEYS */;
INSERT INTO `activity` VALUES ('76a1bca7-e8e9-4e8a-8ef3-9caacfb023d1','Cultural Tour','Exploration of cultural heritage sites'),('a16d5b11-71f0-4a9d-938e-1f5e0fcd3f28','City Tour','Guided city sightseeing tour'),('ab7424c8-c4e7-4ff9-8e55-5b6e1c1a2a5a','Wildlife Safari','See wild animals in natural habitat'),('b45727f8-6b7a-44df-9b2f-098d18d5738f','Bird Watching','Observation of wild birds'),('bb012efd-6edb-49a1-9086-45645e2f6a32','Snorkeling','Underwater swimming with a snorkel'),('d22b34a9-cbb3-4b97-9371-2e1cc4bbf2c5','Mountain Biking','Cycling on mountain trails'),('d56c5a14-3f6b-4a91-8e39-7e3c5e1d93cc','Cooking Class','Learn to cook local dishes'),('da5c0e9d-2e34-4e41-a7a1-20ccf4b9048b','Kayaking','Paddle a kayak on water'),('e06f8a89-3241-4a93-9368-91a3e8d9a36d','Spa Day','Relaxing spa treatments'),('fa5e2cde-73a6-4f32-bc42-1b6d409d57cc','Hiking','Outdoor walking activity');
/*!40000 ALTER TABLE `activity` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings_tour`
--

DROP TABLE IF EXISTS `bookings_tour`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings_tour` (
  `booking_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `tour_id` varchar(255) NOT NULL,
  `adult_number` int NOT NULL,
  `child_number` int NOT NULL,
  `day_start` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `day_end` datetime NOT NULL,
  `total_price` int NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'booked',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`booking_id`),
  KEY `fk_bt_user` (`user_id`),
  KEY `fk_bt_tour` (`tour_id`),
  CONSTRAINT `fk_bt_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`),
  CONSTRAINT `fk_bt_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings_tour`
--

LOCK TABLES `bookings_tour` WRITE;
/*!40000 ALTER TABLE `bookings_tour` DISABLE KEYS */;
INSERT INTO `bookings_tour` VALUES ('10567cc7-05d9-48cb-9652-57883f10ddb2','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',3,1,'2026-03-25 08:00:00','2026-03-28 08:00:00',4375,'Pending','2026-03-20 23:42:17'),('14afc54f-f2ae-4c3d-a941-55f09ef2e43a','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',4,0,'2026-03-25 08:00:00','2026-03-28 08:00:00',4500,'PAID','2026-03-20 23:58:42'),('4dfef3f4-a2e5-41b3-8904-901c32542911','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',4,0,'2026-03-25 08:00:00','2026-03-28 08:00:00',4500,'Pending','2026-03-20 23:48:21'),('55d293c7-ac61-4a1d-93fb-c1aa50e111c0','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',4,2,'2026-03-25 08:00:00','2026-03-28 08:00:00',5250,'Pending','2026-03-20 22:00:31'),('5fc9636c-736e-4607-8498-7dd9fc367d74','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',3,1,'2026-03-25 08:00:00','2026-03-28 08:00:00',4375,'Pending','2026-03-20 23:39:31'),('f2b273ae-a36c-43e2-b83b-0a327c3c5a60','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',3,2,'2026-03-25 08:00:00','2026-03-28 08:00:00',4750,'Pending','2026-03-20 23:26:41'),('f4e40b0e-4359-409b-bdc5-fb4f34512a57','a5d2e692-a004-4c04-aef8-6dcd2e403bed','662da45f-c24e-4c93-8358-b890fd203957',4,1,'2026-03-25 08:00:00','2026-03-28 08:00:00',4875,'Pending','2026-03-20 23:30:46');
/*!40000 ALTER TABLE `bookings_tour` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `category_id` varchar(255) NOT NULL,
  `category_name` varchar(255) DEFAULT NULL,
  `category_description` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT 'active',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES ('2a3f780f-e8b4-4b4d-bf0a-59304e34797a','Relaxation','Spa and wellness services','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('4d3a292a-2a5f-4b61-a7c0-068e4b226bae','Romantic','Tours for couples','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('6c1f5170-3e29-4d7f-9c71-26714d19c97f','Luxury','High-end luxury services','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('74d0f7c6-82c5-4b3a-91fa-4c4d2e47b95a','Family','Tours suitable for families','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('9d825af2-33b4-4479-94de-60db6e9cfa55','Cultural','Cultural and heritage tours','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('9fda652a-9c2b-4486-bb23-637d6d59a9b2','Eco-tourism','Environmentally responsible tours','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('a2f1234b-8d6e-4b7d-bfa3-1f812c6c8e3c','Gastronomy','Food and culinary tours','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('a6b4f531-30a3-4b2b-b4e2-0f837e7bc1e9','Adventure','Outdoor and adventurous activities','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('bd2d6c6e-b1a6-4c81-b7b3-92ed404b4629','Budget','Affordable and budget-friendly options','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('d9a6b6ed-7c21-4848-9b0b-3c50606e0a6f','Wildlife','Wildlife watching and safaris','active','2026-03-15 01:12:04','2026-03-15 01:12:04');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `credit_card`
--

DROP TABLE IF EXISTS `credit_card`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `credit_card` (
  `cardID` varchar(255) NOT NULL,
  `card_number` varchar(255) DEFAULT NULL,
  `card_holder_name` varchar(255) DEFAULT NULL,
  `expiry_time` datetime DEFAULT NULL,
  `card_type` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `user_id` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`cardID`),
  KEY `fk_cc_user` (`user_id`),
  CONSTRAINT `fk_cc_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `credit_card`
--

LOCK TABLES `credit_card` WRITE;
/*!40000 ALTER TABLE `credit_card` DISABLE KEYS */;
INSERT INTO `credit_card` VALUES ('2c93b4de-0b1c-4b39-97a4-fafce0c54671','4111111111111112','Emma James','2026-03-01 00:00:00','Visa','2026-03-15 01:12:04','2026-03-15 01:12:04','e67004bb-f6c4-42c1-a3ee-b96f3c020f3c'),('2dc693b2-3b1f-4c8b-b6e0-185a16cf4823','340000000000009','Bob Johnson','2027-09-01 00:00:00','Amex','2026-03-15 01:12:04','2026-03-15 01:12:04','223c20db-17fc-4b35-a7f7-2693a1a7c56f'),('42ac3147-81c8-4ae8-bc1c-15cb36dcf849','3530111333300000','David Clark','2029-08-01 00:00:00','JCB','2026-03-15 01:12:04','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('7ac4b646-3285-4c86-8e8f-ecafab5e10e3','5500000000000004','Alice Smith','2025-06-01 00:00:00','MasterCard','2026-03-15 01:12:04','2026-03-15 01:12:04','de6173f4-11c4-4641-a929-d5b2d4996b5f'),('9c0f1b9d-6d53-4b0d-bc21-4d3c87f21310','340000000000010','Grace Hall','2025-01-01 00:00:00','Amex','2026-03-15 01:12:04','2026-03-15 01:12:04','e61dc84b-3c08-4074-8c41-8e9c88ae21fc'),('b6ab78ef-97e5-41f2-b83c-ff107723dc6f','6011000000000004','Carol Miller','2028-04-01 00:00:00','Discover','2026-03-15 01:12:04','2026-03-15 01:12:04','f8be15c7-9c0a-4208-b191-55d7c665d8ae'),('b973ced4-78f3-47db-9a33-43dcadf9b80b','3530111333300001','Isla Jones','2029-02-01 00:00:00','JCB','2026-03-15 01:12:04','2026-03-15 01:12:04','0103e8c7-9130-49b0-a504-cfe839fdb92c'),('c45d67c3-7aa9-4373-a244-479aa2f9f213','5500000000000005','Frank White','2027-11-01 00:00:00','MasterCard','2026-03-15 01:12:04','2026-03-15 01:12:04','5de8e5fd-e181-44a6-ae3f-9a4a9a91c42a'),('dcc3c3e3-2b99-4b93-b2ff-4c8d91c94c19','4111111111111111','John Doe','2026-12-01 00:00:00','Visa','2026-03-15 01:12:04','2026-03-15 01:12:04','f034acb9-e06f-4a15-bd9e-92ec16d9f98d'),('fca69ed4-c262-4a6e-bcb2-3384f59b3bd4','6011000000000005','Henry Young','2026-09-01 00:00:00','Discover','2026-03-15 01:12:04','2026-03-15 01:12:04',NULL);
/*!40000 ALTER TABLE `credit_card` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `feedbacks`
--

DROP TABLE IF EXISTS `feedbacks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `feedbacks` (
  `feedback_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `tour_id` varchar(255) NOT NULL,
  `content` varchar(255) DEFAULT NULL,
  `create_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `rating` decimal(2,1) NOT NULL DEFAULT '5.0',
  `status` varchar(255) NOT NULL DEFAULT 'pending',
  `title` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`feedback_id`),
  KEY `fk_fb_user` (`user_id`),
  KEY `fk_fb_tour` (`tour_id`),
  CONSTRAINT `fk_fb_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_fb_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `feedbacks`
--

LOCK TABLES `feedbacks` WRITE;
/*!40000 ALTER TABLE `feedbacks` DISABLE KEYS */;
/*!40000 ALTER TABLE `feedbacks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `follow_subcompanies`
--

DROP TABLE IF EXISTS `follow_subcompanies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `follow_subcompanies` (
  `follow_id` varchar(36) NOT NULL,
  `customer_id` varchar(255) NOT NULL,
  `sub_company_id` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`follow_id`),
  KEY `fk_fs_customer` (`customer_id`),
  KEY `fk_fs_subcompany` (`sub_company_id`),
  CONSTRAINT `fk_fs_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_fs_subcompany` FOREIGN KEY (`sub_company_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `follow_subcompanies`
--

LOCK TABLES `follow_subcompanies` WRITE;
/*!40000 ALTER TABLE `follow_subcompanies` DISABLE KEYS */;
/*!40000 ALTER TABLE `follow_subcompanies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `image`
--

DROP TABLE IF EXISTS `image`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `image` (
  `image_id` varchar(255) NOT NULL,
  `image_link` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `image_order` int DEFAULT '1',
  `create_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`image_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `image`
--

LOCK TABLES `image` WRITE;
/*!40000 ALTER TABLE `image` DISABLE KEYS */;
INSERT INTO `image` VALUES ('4bf56391-94f1-4f64-9c4f-3f2c5e7e1d12','https://example.com/images/tour1_img1.jpg','Tour start point',1,'2026-03-15 01:12:04'),('8b4d5c6f-1a3e-4d5a-9c7e-6f2a4b8c9e7d','https://example.com/images/tour5_img1.jpg','Forest hike',1,'2026-03-15 01:12:04'),('9a3f45b2-6f8a-4b7a-b7c3-5a2b4e5c7f8d','https://example.com/images/tour4_img2.jpg','River crossing',2,'2026-03-15 01:12:04'),('a8796d9a-4e19-4d47-9a3b-4c13c620a1bf','https://example.com/images/tour1_img2.jpg','Group photo',2,'2026-03-15 01:12:04'),('af7e8d91-7d2f-4b6a-bd5a-9d4f1e7c3a2b','https://example.com/images/tour5_img2.jpg','Waterfall view',2,'2026-03-15 01:12:04'),('b2c1d2f3-46af-4f15-8a1a-8d5b6c11bc3a','https://example.com/images/tour2_img2.jpg','Sunset view',2,'2026-03-15 01:12:04'),('b5f7c6a1-4c12-4d1b-9f3a-3e9d3a41f6d9','https://example.com/images/tour4_img1.jpg','Mountain trail',1,'2026-03-15 01:12:04'),('c4d3a7f6-5b2f-4a6a-b3e5-7d8e0c10d7db','https://example.com/images/tour3_img1.jpg','Ancient ruins',1,'2026-03-15 01:12:04'),('d3f5b4a9-4e47-4e8f-8e5d-6c8b0f1d7d34','https://example.com/images/tour3_img2.jpg','Local market',2,'2026-03-15 01:12:04'),('e256d2a8-7a9b-4b32-8d4a-2d6a7853c8f1','https://example.com/images/tour2_img1.jpg','Scenery at the beach',1,'2026-03-15 01:12:04');
/*!40000 ALTER TABLE `image` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `message_id` varchar(255) NOT NULL,
  `sender_id` varchar(255) NOT NULL,
  `receiver_id` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `sent_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `is_read` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`message_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` varchar(255) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `message` tinytext NOT NULL,
  `type` varchar(255) DEFAULT NULL,
  `link` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) DEFAULT NULL,
  `is_deleted` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment_method`
--

DROP TABLE IF EXISTS `payment_method`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment_method` (
  `method_id` varchar(255) NOT NULL,
  `method_name` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `is_active` bit(1) DEFAULT b'1',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`method_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment_method`
--

LOCK TABLES `payment_method` WRITE;
/*!40000 ALTER TABLE `payment_method` DISABLE KEYS */;
/*!40000 ALTER TABLE `payment_method` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment_order_refs`
--

DROP TABLE IF EXISTS `payment_order_refs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment_order_refs` (
  `order_code` bigint NOT NULL,
  `booking_id` varchar(255) DEFAULT NULL,
  `user_id` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`order_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment_order_refs`
--

LOCK TABLES `payment_order_refs` WRITE;
/*!40000 ALTER TABLE `payment_order_refs` DISABLE KEYS */;
INSERT INTO `payment_order_refs` VALUES (1774018838261,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774024009530,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774024107863,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774024262096,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774024785740,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774024949820,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774025307594,NULL,'a5d2e692-a004-4c04-aef8-6dcd2e403bed'),(1774025929701,'14afc54f-f2ae-4c3d-a941-55f09ef2e43a','a5d2e692-a004-4c04-aef8-6dcd2e403bed');
/*!40000 ALTER TABLE `payment_order_refs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `payment_id` varchar(255) NOT NULL,
  `booking_id` varchar(255) NOT NULL,
  `payment_method_id` varchar(255) NOT NULL,
  `status` varchar(255) DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `pay_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `payment_reference` varchar(255) DEFAULT NULL,
  `currency` varchar(255) DEFAULT NULL,
  `order_code` bigint DEFAULT NULL,
  `payer_account_number` varchar(255) DEFAULT NULL,
  `payer_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`payment_id`),
  KEY `fk_pay_booking` (`booking_id`),
  KEY `fk_pay_method` (`payment_method_id`),
  CONSTRAINT `fk_pay_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings_tour` (`booking_id`),
  CONSTRAINT `fk_pay_method` FOREIGN KEY (`payment_method_id`) REFERENCES `payment_method` (`method_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permissions`
--

DROP TABLE IF EXISTS `permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permissions` (
  `permission_id` varchar(255) NOT NULL,
  `permission_name` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `level` int DEFAULT NULL,
  `create_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`permission_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permissions`
--

LOCK TABLES `permissions` WRITE;
/*!40000 ALTER TABLE `permissions` DISABLE KEYS */;
INSERT INTO `permissions` VALUES ('0bb8b1be-b7a2-42aa-b105-e121a6a8e103','write','Write permission',2,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('4812e6cf-1f10-4a49-8cfa-4d5e1a8d2d66','manage_roles','Manage roles and permissions',4,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('63f45d4e-02b2-4e03-9101-bc82626d5d52','view_logs','View logs',2,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('67c235d0-9a84-4c6e-b1bc-65e82c96a12e','delete','Delete permission',3,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('92891f45-e7fd-4d98-84e2-cb6b0b5a4179','admin','Administrator access',5,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('b82e3c49-c55e-4f95-92ed-b7b8dd4b6a9f','manage_users','Manage users',4,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('baf47cd1-6c1f-4d89-8a50-1eaa9b1c9711','read','Read permission',1,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('bc85f0e3-4a31-4c95-b7c5-0c2b7cf6d35f','super_admin','Full system access',6,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('c334a129-d5b5-498e-aaa0-034b123037e6','execute','Execute scripts',3,'2026-03-15 01:12:04','2026-03-15 01:12:04'),('e6dc7e1e-7c79-4d39-83f5-9f76a3be39f1','update','Update permission',2,'2026-03-15 01:12:04','2026-03-15 01:12:04');
/*!40000 ALTER TABLE `permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `place`
--

DROP TABLE IF EXISTS `place`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `place` (
  `place_id` varchar(255) NOT NULL,
  `place_name` varchar(255) DEFAULT NULL,
  `place_description` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `gps_coordinates` varchar(255) DEFAULT NULL,
  `rating` decimal(2,1) DEFAULT '5.0',
  PRIMARY KEY (`place_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `place`
--

LOCK TABLES `place` WRITE;
/*!40000 ALTER TABLE `place` DISABLE KEYS */;
INSERT INTO `place` VALUES ('1f2c3420-2b76-44d2-bdcb-b2b4161257ef','Hội An','Phố cổ Hội An','https://example.com/images/hoian.jpg','15.8801,108.3380',4.9),('52f5b80b-68b5-4ea4-8e55-df5e3e07a15e','Ninh Bình','Trang An và Tam Cốc','https://example.com/images/ninhbinh.jpg','20.2539,105.9745',4.6),('5c51408c-b251-4c10-91b0-1ad23e1ec43e','Hạ Long Bay','Di sản thiên nhiên thế giới','https://example.com/images/halong.jpg','20.9101,107.1839',4.8),('63f45d4e-02b2-4e03-9101-bc82626d5d52','Đà Lạt','Thành phố sương mù','https://example.com/images/dalat.jpg','11.9404,108.4583',4.7),('a8370e70-172b-4554-8d01-66085e1c1e84','Phú Quốc','Đảo ngọc của Việt Nam','https://example.com/images/phuquoc.jpg','10.2899,103.9840',4.5),('af5f81f3-9c9c-402c-84a2-1877341fc28e','Sa Pa','Thị trấn trong mây','https://example.com/images/sapa.jpg','22.3964,103.9025',4.7),('b9d9b4e1-92ed-4f5c-b4f1-524b012ff4b5','Mũi Né','Biển xanh và cát trắng','https://example.com/images/muine.jpg','10.9333,108.1000',4.6),('c85c016a-4c77-4697-94f3-b77f203786d9','Cần Thơ','Chợ nổi Cái Răng','https://example.com/images/cantho.jpg','10.0333,105.7833',4.4),('d08c7253-1cde-4f9c-9f5e-d2dcf110ec63','Tây Bắc','Cảnh quan núi rừng hoang sơ','https://example.com/images/taybac.jpg','21.0333,103.2333',4.8),('f8a6f5f3-5cd2-4a95-9a28-0e60c0202f6c','Côn Đảo','Đảo thiên đường hoang sơ','https://example.com/images/condao.jpg','8.6833,106.6000',4.9);
/*!40000 ALTER TABLE `place` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `promotions`
--

DROP TABLE IF EXISTS `promotions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `promotions` (
  `promotion_id` varchar(255) NOT NULL,
  `create_by` varchar(255) DEFAULT NULL,
  `code` varchar(255) DEFAULT NULL,
  `quantity` int DEFAULT NULL,
  `conditions` varchar(255) DEFAULT NULL,
  `discount_percent` int DEFAULT NULL,
  `start_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `end_time` datetime NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'active',
  `description` varchar(255) DEFAULT NULL,
  `min_purchase` int DEFAULT NULL,
  PRIMARY KEY (`promotion_id`),
  KEY `fk_promo_creator` (`create_by`),
  CONSTRAINT `fk_promo_creator` FOREIGN KEY (`create_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `promotions`
--

LOCK TABLES `promotions` WRITE;
/*!40000 ALTER TABLE `promotions` DISABLE KEYS */;
/*!40000 ALTER TABLE `promotions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `report_tour`
--

DROP TABLE IF EXISTS `report_tour`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `report_tour` (
  `report_id` bigint NOT NULL AUTO_INCREMENT,
  `tour_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `reason_code` varchar(32) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `status` varchar(16) NOT NULL DEFAULT 'PENDING',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`report_id`),
  KEY `fk_rt_tour` (`tour_id`),
  KEY `fk_rt_user` (`user_id`),
  CONSTRAINT `fk_rt_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rt_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `report_tour`
--

LOCK TABLES `report_tour` WRITE;
/*!40000 ALTER TABLE `report_tour` DISABLE KEYS */;
/*!40000 ALTER TABLE `report_tour` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `service_id` varchar(255) NOT NULL,
  `service_name` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`service_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES ('1fa2566d-07ab-44fc-9b07-2f87ec860baa','Insurance','Travel insurance services','2026-03-15 01:12:04','2026-03-15 01:12:04'),('29d53de4-445c-4a2e-b01f-0e80358412bb','Equipment Rental','Rental services for outdoor equipment','2026-03-15 01:12:04','2026-03-15 01:12:04'),('38f3b2db-3bb8-4e26-bb24-2e0469274462','Event Planning','Planning and organizing events','2026-03-15 01:12:04','2026-03-15 01:12:04'),('6f2bb4e1-632d-4e2a-9a91-564d11c49057','Guided Tours','Professional guides for city tours','2026-03-15 01:12:04','2026-03-15 01:12:04'),('7f3d2b7c-c9a4-4d39-8d15-6bb8b034ccdb','Accommodation Booking','Hotel and guesthouse booking service','2026-03-15 01:12:04','2026-03-15 01:12:04'),('850d3c12-2234-4f44-9b5d-3c72e0ccce0d','Food Catering','Provision of meals during tours','2026-03-15 01:12:04','2026-03-15 01:12:04'),('ac7b34a2-8b5a-4a3b-9f3a-10ec2e645e6d','Photography','Professional photography services','2026-03-15 01:12:04','2026-03-15 01:12:04'),('c7f14723-111b-4e19-b88d-3ca9f5301d3d','Airport Transfer','Transportation to and from airport','2026-03-15 01:12:04','2026-03-15 01:12:04'),('d53a52b3-0d0a-4b1f-b429-7b4b82652e88','Spa & Wellness','Spa treatments and wellness programs','2026-03-15 01:12:04','2026-03-15 01:12:04'),('fa3d9c71-6a91-4f6a-89dd-8b6d521ff1c2','Language Assistance','Translation and interpretation services','2026-03-15 01:12:04','2026-03-15 01:12:04');
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subcompany_details`
--

DROP TABLE IF EXISTS `subcompany_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subcompany_details` (
  `user_id` varchar(255) NOT NULL,
  `website` varchar(255) DEFAULT NULL,
  `description` text,
  PRIMARY KEY (`user_id`),
  CONSTRAINT `fk_scd_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subcompany_details`
--

LOCK TABLES `subcompany_details` WRITE;
/*!40000 ALTER TABLE `subcompany_details` DISABLE KEYS */;
/*!40000 ALTER TABLE `subcompany_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `t_pay`
--

DROP TABLE IF EXISTS `t_pay`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_pay` (
  `tpay_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `balance` decimal(18,2) NOT NULL DEFAULT '0.00',
  `currency` varchar(255) NOT NULL DEFAULT 'VND',
  `status` varchar(255) NOT NULL DEFAULT 'active',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`tpay_id`),
  KEY `fk_tpay_user` (`user_id`),
  CONSTRAINT `fk_tpay_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_pay`
--

LOCK TABLES `t_pay` WRITE;
/*!40000 ALTER TABLE `t_pay` DISABLE KEYS */;
INSERT INTO `t_pay` VALUES ('0874bb60-f00f-4ff1-a718-0e76f4b293a0','e61dc84b-3c08-4074-8c41-8e9c88ae21fc',300000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('1ad26d3c-6a10-4de7-b6c7-7d71f9dd12d7','f8be15c7-9c0a-4208-b191-55d7c665d8ae',50000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('232f7891-bd18-44a7-a47d-d0eab08b39f1','223c20db-17fc-4b35-a7f7-2693a1a7c56f',150000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('2fd82d1d-04b3-439c-9f83-50eac187fa78','f034acb9-e06f-4a15-bd9e-92ec16d9f98d',100000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('97a2fa7c-9ac7-4f64-a6c6-4423f327dabf','de6173f4-11c4-4641-a929-d5b2d4996b5f',200000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('9aee79c1-b4cf-4cf0-bc32-df0fc6a96102','e67004bb-f6c4-42c1-a3ee-b96f3c020f3c',120000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('d3a3cf8a-014f-4f18-bcc4-9f02a9d5e29a','5de8e5fd-e181-44a6-ae3f-9a4a9a91c42a',90000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('d87f11d0-47c6-4f68-901e-20f5f54043f0','0103e8c7-9130-49b0-a504-cfe839fdb92c',40000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04'),('d8e1e2ef-0e63-4f64-958d-b053f7f5c0fc','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6',75000.00,'VND','active','2026-03-15 01:12:04','2026-03-15 01:12:04');
/*!40000 ALTER TABLE `t_pay` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `t_pay_transaction`
--

DROP TABLE IF EXISTS `t_pay_transaction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_pay_transaction` (
  `transaction_id` varchar(255) NOT NULL,
  `tpay_id` varchar(255) NOT NULL,
  `amount` decimal(18,2) NOT NULL,
  `type` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'pending',
  `description` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`transaction_id`),
  KEY `fk_tpaytxn_tpay` (`tpay_id`),
  CONSTRAINT `fk_tpaytxn_tpay` FOREIGN KEY (`tpay_id`) REFERENCES `t_pay` (`tpay_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_pay_transaction`
--

LOCK TABLES `t_pay_transaction` WRITE;
/*!40000 ALTER TABLE `t_pay_transaction` DISABLE KEYS */;
INSERT INTO `t_pay_transaction` VALUES ('0bfe6c13-bb18-4ee1-a623-e17f75d5a03e','97a2fa7c-9ac7-4f64-a6c6-4423f327dabf',50000.00,'withdraw','pending','ATM withdrawal','2026-03-15 01:12:04'),('6314f1b3-7c8c-4f84-a68d-51ff13e98a96','1ad26d3c-6a10-4de7-b6c7-7d71f9dd12d7',75000.00,'transfer','pending','Transfer to friend','2026-03-15 01:12:04'),('9b199b8d-4c85-4083-a7f0-dc053d659f46','9aee79c1-b4cf-4cf0-bc32-df0fc6a96102',150000.00,'deposit','pending','Received payment','2026-03-15 01:12:04'),('ac0804e0-0f62-4a33-8126-e3be9ef32e50','d3a3cf8a-014f-4f18-bcc4-9f02a9d5e29a',10000.00,'withdraw','pending','Withdraw at store','2026-03-15 01:12:04'),('c8ebc005-fb3a-44b9-bf37-278f31de3266','232f7891-bd18-44a7-a47d-d0eab08b39f1',20000.00,'purchase','pending','Buy online','2026-03-15 01:12:04'),('d48c6f9e-e623-41ae-9b70-cbf12b83ff2d','d8e1e2ef-0e63-4f64-958d-b053f7f5c0fc',40000.00,'top-up','pending','Top-up from bank','2026-03-15 01:12:04'),('e6b16525-6d5f-43d5-8a1c-b0d69de4e6d5','0874bb60-f00f-4ff1-a718-0e76f4b293a0',30000.00,'purchase','pending','Buy groceries','2026-03-15 01:12:04'),('f6164022-74a4-4ff6-a180-4c9b3b42a395','d87f11d0-47c6-4f68-901e-20f5f54043f0',90000.00,'transfer','pending','Transfer to family','2026-03-15 01:12:04'),('fa2369ee-9f7c-4dd6-b158-1394f5e2f524','2fd82d1d-04b3-439c-9f83-50eac187fa78',100000.00,'top-up','pending','Initial top-up','2026-03-15 01:12:04');
/*!40000 ALTER TABLE `t_pay_transaction` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `token_authentication`
--

DROP TABLE IF EXISTS `token_authentication`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `token_authentication` (
  `token_id` varchar(255) NOT NULL,
  `token_value` varchar(255) DEFAULT NULL,
  `create_at` datetime DEFAULT NULL,
  `expires_at` datetime DEFAULT NULL,
  `is_used` bit(1) DEFAULT NULL,
  `user_id` varchar(255) NOT NULL,
  PRIMARY KEY (`token_id`),
  UNIQUE KEY `token_value` (`token_value`),
  KEY `fk_token_user` (`user_id`),
  CONSTRAINT `fk_token_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `token_authentication`
--

LOCK TABLES `token_authentication` WRITE;
/*!40000 ALTER TABLE `token_authentication` DISABLE KEYS */;
INSERT INTO `token_authentication` VALUES ('0d3e6cf6-45a5-4bbf-b768-64d991aabf49','tok_qwe000','2026-03-15 01:12:04','2026-03-18 01:12:04',_binary '\0','0103e8c7-9130-49b0-a504-cfe839fdb92c'),('0f9d4c49-a68d-4d59-94ce-1d2c9ecb66de','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc0MDE5MjE2LCJleHAiOjE3NzQwMjI4MTZ9.olCm4RovgClW7oPIV8YORTW7XAFeMJx6LQJYyh_-gI8','2026-03-20 22:06:57','2026-03-21 22:06:57',_binary '','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('125f8dab-34df-486b-8e65-e90383425548','847483c7-df41-4535-86aa-fee047ca8564','2026-03-20 21:51:35','2026-03-21 21:51:35',_binary '','a5d2e692-a004-4c04-aef8-6dcd2e403bed'),('147c63e4-80cb-4954-8ce2-8fa6e241f093','tok_ghi789','2026-03-15 01:12:04','2026-03-16 01:12:04',_binary '','223c20db-17fc-4b35-a7f7-2693a1a7c56f'),('1e32b0ed-34b5-4c6e-90f2-1100b174dcee','tok_lmn321','2026-03-15 01:12:04','2026-03-20 01:12:04',_binary '\0','5de8e5fd-e181-44a6-ae3f-9a4a9a91c42a'),('239bdf8e-b1b2-4c1f-8dbb-4306e384cbf2','tok_xyz123','2026-03-15 01:12:04','2026-03-17 01:12:04',_binary '\0','f8be15c7-9c0a-4208-b191-55d7c665d8ae'),('292fd8b2-feba-4ab5-aab8-fd08a1b6f4be','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJob25ncGhvbmciLCJ1c2VySWQiOiJhNWQyZTY5Mi1hMDA0LTRjMDQtYWVmOC02ZGNkMmU0MDNiZWQiLCJyb2xlIjoidXNlciIsImlhdCI6MTc3NDAyMzk2MywiZXhwIjoxNzc0MDI3NTYzfQ.H9xhLm-awHzOL3Kkwjq1jlhwZA6XmyGtxTRASCQkxRY','2026-03-20 23:26:03','2026-03-21 23:26:03',_binary '\0','a5d2e692-a004-4c04-aef8-6dcd2e403bed'),('2ecf2c89-2c35-4c06-91d3-19cbeade9e75','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzczOTQxODQ1LCJleHAiOjE3NzM5NDU0NDV9.rX94mZQtK2JHHZr5JA62EVVqPbCBmDGAwD5XMK8BT0Y','2026-03-20 00:37:25','2026-03-21 00:37:25',_binary '\0','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('2f32199f-a6f3-46f3-bed0-e255d3d83031','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzczOTk1Mzc4LCJleHAiOjE3NzM5OTg5Nzh9.mEJS_SrBTrrx29tNWUM53MMovrUCAfPAWZCUAXmm-FQ','2026-03-20 15:29:38','2026-03-21 15:29:38',_binary '\0','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('36af10e9-9396-4432-b35e-f388584d9b9e','463fd9b8-f8de-4de8-a087-864fe3e8cfe5','2026-03-20 00:35:55','2026-03-21 00:35:55',_binary '','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('3dd0dba2-3c6c-4e43-aac6-3b509d6ef509','tok_def456','2026-03-15 01:12:04','2026-03-16 01:12:04',_binary '\0','de6173f4-11c4-4641-a929-d5b2d4996b5f'),('3ed9ca0a-4136-4180-872a-1a80ffd4cb9d','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzczOTk1MjM5LCJleHAiOjE3NzM5OTg4Mzl9.pjLAoqafOPiaGI1ChE2k1AI95WfoLVIx4OYYCqLuv4k','2026-03-20 15:27:19','2026-03-21 15:27:19',_binary '\0','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('7b30117c-9d20-42a5-aed6-26ab4359ed9a','tok_abc123','2026-03-15 01:12:04','2026-03-16 01:12:04',_binary '\0','f034acb9-e06f-4a15-bd9e-92ec16d9f98d'),('96cbe39e-e89a-4fca-9adb-cd1fd64fa344','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc0MDE1NjQ5LCJleHAiOjE3NzQwMTkyNDl9.GgtkI_w5fwWSoDTwSxrNpz_4YIp5BYOzOhXQRFGDUyI','2026-03-20 21:07:29','2026-03-21 21:07:29',_binary '\0','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('a23d9a64-f0f2-4f14-8dc1-4c4f8dcf8200','tok_mno456','2026-03-15 01:12:04','2026-03-18 01:12:04',_binary '\0','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('a96879f2-24c9-4085-81d3-becc2dd44dc5','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJob25ncGhvbmciLCJ1c2VySWQiOiJhNWQyZTY5Mi1hMDA0LTRjMDQtYWVmOC02ZGNkMmU0MDNiZWQiLCJyb2xlIjoidXNlciIsImlhdCI6MTc3NDAxODMxMywiZXhwIjoxNzc0MDIxOTEzfQ.UnPDl1GAdIayhuOh_SMVk7ofNCUT2Rm2xG2X9zkM0Ds','2026-03-20 21:51:54','2026-03-21 21:51:54',_binary '\0','a5d2e692-a004-4c04-aef8-6dcd2e403bed'),('b6701b66-86e5-4d32-b67a-8ed469c2c204','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzczOTk4MTAyLCJleHAiOjE3NzQwMDE3MDJ9.oHYQ6_U8qKsNJLUKhtpLf3li-jBbQ6mgWGBpw-Q6_NY','2026-03-20 16:15:03','2026-03-21 16:15:03',_binary '\0','29795ebe-a211-4ab0-9302-3b1ac63d182b'),('c4cbd940-0d27-4e5a-9f87-f5ea6ff8d9a5','tok_uvw654','2026-03-15 01:12:04','2026-03-16 01:12:04',_binary '\0','e61dc84b-3c08-4074-8c41-8e9c88ae21fc'),('e75f1f63-42e5-4f33-9c4a-90859f6d85d2','tok_pqr789','2026-03-15 01:12:04','2026-03-16 01:12:04',_binary '','e67004bb-f6c4-42c1-a3ee-b96f3c020f3c'),('f5d44177-b3a5-4d46-b29e-0278f559c365','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJob25ncGhvbmciLCJ1c2VySWQiOiJhNWQyZTY5Mi1hMDA0LTRjMDQtYWVmOC02ZGNkMmU0MDNiZWQiLCJyb2xlIjoidXNlciIsImlhdCI6MTc3NDAyNDY1NiwiZXhwIjoxNzc0MDI4MjU2fQ.a7OOREKPfh-LGbaqc6JLDc4Smp8JqUCFopaAIFJKfYo','2026-03-20 23:37:37','2026-03-21 23:37:37',_binary '','a5d2e692-a004-4c04-aef8-6dcd2e403bed'),('faef4788-c573-4053-9531-cf5ee1cae6e9','eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0cmFuaG9uZ3Bob25nIiwidXNlcklkIjoiMjk3OTVlYmUtYTIxMS00YWIwLTkzMDItM2IxYWM2M2QxODJiIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc0MDE4NDY1LCJleHAiOjE3NzQwMjIwNjV9.fSbYoarrbbP14CPZdQWWIunmEFf3VSLl8qGb4lP64XY','2026-03-20 21:54:25','2026-03-21 21:54:25',_binary '','29795ebe-a211-4ab0-9302-3b1ac63d182b');
/*!40000 ALTER TABLE `token_authentication` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_activities`
--

DROP TABLE IF EXISTS `tour_activities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_activities` (
  `tour_id` varchar(255) NOT NULL,
  `activity_id` varchar(255) NOT NULL,
  `date_no` int DEFAULT NULL,
  `note` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`tour_id`,`activity_id`),
  KEY `fk_ta_activity` (`activity_id`),
  CONSTRAINT `fk_ta_activity` FOREIGN KEY (`activity_id`) REFERENCES `activity` (`activity_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ta_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_activities`
--

LOCK TABLES `tour_activities` WRITE;
/*!40000 ALTER TABLE `tour_activities` DISABLE KEYS */;
INSERT INTO `tour_activities` VALUES ('662da45f-c24e-4c93-8358-b890fd203957','a16d5b11-71f0-4a9d-938e-1f5e0fcd3f28',NULL,NULL),('662da45f-c24e-4c93-8358-b890fd203957','ab7424c8-c4e7-4ff9-8e55-5b6e1c1a2a5a',NULL,NULL),('662da45f-c24e-4c93-8358-b890fd203957','d22b34a9-cbb3-4b97-9371-2e1cc4bbf2c5',NULL,NULL),('662da45f-c24e-4c93-8358-b890fd203957','da5c0e9d-2e34-4e41-a7a1-20ccf4b9048b',NULL,NULL);
/*!40000 ALTER TABLE `tour_activities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_favorites`
--

DROP TABLE IF EXISTS `tour_favorites`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_favorites` (
  `tour_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  PRIMARY KEY (`tour_id`,`user_id`),
  KEY `fk_tf_user` (`user_id`),
  CONSTRAINT `fk_tf_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tf_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_favorites`
--

LOCK TABLES `tour_favorites` WRITE;
/*!40000 ALTER TABLE `tour_favorites` DISABLE KEYS */;
/*!40000 ALTER TABLE `tour_favorites` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_promotions`
--

DROP TABLE IF EXISTS `tour_promotions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_promotions` (
  `tour_id` varchar(255) NOT NULL,
  `promotion_id` varchar(255) NOT NULL,
  PRIMARY KEY (`tour_id`,`promotion_id`),
  KEY `fk_tp_promo` (`promotion_id`),
  CONSTRAINT `fk_tp_promo` FOREIGN KEY (`promotion_id`) REFERENCES `promotions` (`promotion_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tp_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_promotions`
--

LOCK TABLES `tour_promotions` WRITE;
/*!40000 ALTER TABLE `tour_promotions` DISABLE KEYS */;
/*!40000 ALTER TABLE `tour_promotions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_service`
--

DROP TABLE IF EXISTS `tour_service`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_service` (
  `tour_id` varchar(255) NOT NULL,
  `service_id` varchar(255) NOT NULL,
  PRIMARY KEY (`tour_id`,`service_id`),
  KEY `fk_ts_service` (`service_id`),
  CONSTRAINT `fk_ts_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ts_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_service`
--

LOCK TABLES `tour_service` WRITE;
/*!40000 ALTER TABLE `tour_service` DISABLE KEYS */;
INSERT INTO `tour_service` VALUES ('b18d881d-dbb9-4d8b-bbfc-1fe983dfe4ee','1fa2566d-07ab-44fc-9b07-2f87ec860baa'),('662da45f-c24e-4c93-8358-b890fd203957','29d53de4-445c-4a2e-b01f-0e80358412bb'),('ab1bc5f4-c0ef-4c37-a986-3e387a1cb0f4','29d53de4-445c-4a2e-b01f-0e80358412bb'),('7fc96a7a-feb5-4a7d-9cf9-e3f1e3edcc79','38f3b2db-3bb8-4e26-bb24-2e0469274462'),('0cb97470-f7c1-4b5b-a7d4-199a0b0c2b76','6f2bb4e1-632d-4e2a-9a91-564d11c49057'),('662da45f-c24e-4c93-8358-b890fd203957','6f2bb4e1-632d-4e2a-9a91-564d11c49057'),('93517704-0ce9-45f4-b3f9-7a3fcb2d70ec','6f2bb4e1-632d-4e2a-9a91-564d11c49057'),('1a4c71b6-34fa-4f75-93c0-0bb7ef2e60a4','7f3d2b7c-c9a4-4d39-8d15-6bb8b034ccdb'),('662da45f-c24e-4c93-8358-b890fd203957','7f3d2b7c-c9a4-4d39-8d15-6bb8b034ccdb'),('87b5a9e2-5b32-4ec1-b4a2-289d0ddbb2cb','850d3c12-2234-4f44-9b5d-3c72e0ccce0d'),('0cb97470-f7c1-4b5b-a7d4-199a0b0c2b76','c7f14723-111b-4e19-b88d-3ca9f5301d3d'),('f4e8f6c9-d6ee-44a2-b8f1-3409c51a06cd','d53a52b3-0d0a-4b1f-b429-7b4b82652e88'),('662da45f-c24e-4c93-8358-b890fd203957','fa3d9c71-6a91-4f6a-89dd-8b6d521ff1c2'),('66b1e29f-3f0f-4b6b-bcb9-136cb5124c79','fa3d9c71-6a91-4f6a-89dd-8b6d521ff1c2');
/*!40000 ALTER TABLE `tour_service` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_waitlist`
--

DROP TABLE IF EXISTS `tour_waitlist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_waitlist` (
  `waitlist_id` varchar(255) NOT NULL,
  `tour_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `register_date` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` varchar(20) NOT NULL,
  `expiration_date` datetime DEFAULT NULL,
  `adult_number` int NOT NULL DEFAULT '1',
  `child_number` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`waitlist_id`),
  KEY `fk_wl_tour` (`tour_id`),
  KEY `fk_wl_user` (`user_id`),
  CONSTRAINT `fk_wl_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`),
  CONSTRAINT `fk_wl_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_waitlist`
--

LOCK TABLES `tour_waitlist` WRITE;
/*!40000 ALTER TABLE `tour_waitlist` DISABLE KEYS */;
/*!40000 ALTER TABLE `tour_waitlist` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tours`
--

DROP TABLE IF EXISTS `tours`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tours` (
  `tour_id` varchar(255) NOT NULL,
  `manage_by` varchar(255) DEFAULT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `duration` int DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `tourist_number_assigned` int DEFAULT NULL,
  `min_people` int DEFAULT NULL,
  `max_people` int DEFAULT NULL,
  `tour_name` varchar(255) DEFAULT NULL,
  `thumbnail` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT 'active',
  `place_id` varchar(255) DEFAULT NULL,
  `category_id` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`tour_id`),
  KEY `fk_tour_manager` (`manage_by`),
  KEY `fk_tour_place` (`place_id`),
  KEY `fk_tour_category` (`category_id`),
  CONSTRAINT `fk_tour_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON DELETE SET NULL,
  CONSTRAINT `fk_tour_manager` FOREIGN KEY (`manage_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL,
  CONSTRAINT `fk_tour_place` FOREIGN KEY (`place_id`) REFERENCES `place` (`place_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tours`
--

LOCK TABLES `tours` WRITE;
/*!40000 ALTER TABLE `tours` DISABLE KEYS */;
INSERT INTO `tours` VALUES ('0cb97470-f7c1-4b5b-a7d4-199a0b0c2b76','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',2,'Khám phá vịnh Hạ Long bằng du thuyền',1500000.00,20,5,25,'Tour Hạ Long 2 ngày','https://example.com/thumbs/halong2.jpg','active','5c51408c-b251-4c10-91b0-1ad23e1ec43e',NULL),('1a4c71b6-34fa-4f75-93c0-0bb7ef2e60a4','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',2,'Du lịch nghỉ dưỡng biển Mũi Né',1000000.00,13,3,20,'Tour Mũi Né 2 ngày','https://example.com/thumbs/muine.jpg','active','b9d9b4e1-92ed-4f5c-b4f1-524b012ff4b5',NULL),('29f7d0a9-cd62-4035-a95a-1391b8db4db5','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',3,'Khám phá Côn Đảo - hoang sơ và yên bình',2500000.00,6,2,10,'Tour Côn Đảo 3 ngày','https://example.com/thumbs/condao.jpg','active','f8a6f5f3-5cd2-4a95-9a28-0e60c0202f6c',NULL),('662da45f-c24e-4c93-8358-b890fd203957','29795ebe-a211-4ab0-9302-3b1ac63d182b','2026-03-20 21:57:54','2026-03-20 21:41:13',3,'Explore the beauty of Hội An in 3 days.',2500.00,32,2,10,'3 Day Hội An','https://vcdn1-dulich.vnecdn.net/2022/06/01/Hoi-An-VnExpress-5851-16488048-4863-2250-1654057244.jpg?w=0&h=0&q=100&dpr=2&fit=crop&s=k1SeSD7zn2e69TSWKfpoag','ACTIVE','1f2c3420-2b76-44d2-bdcb-b2b4161257ef','2a3f780f-e8b4-4b4d-bf0a-59304e34797a'),('66b1e29f-3f0f-4b6b-bcb9-136cb5124c79','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',1,'Chợ nổi Cái Răng buổi sáng',450000.00,9,2,12,'Tour Cần Thơ 1 ngày','https://example.com/thumbs/cantho.jpg','active','c85c016a-4c77-4697-94f3-b77f203786d9',NULL),('7fc96a7a-feb5-4a7d-9cf9-e3f1e3edcc79','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',1,'Tham quan Tam Cốc và hang động Tràng An',650000.00,18,4,22,'Tour Ninh Bình 1 ngày','https://example.com/thumbs/ninhbinh.jpg','active','52f5b80b-68b5-4ea4-8e55-df5e3e07a15e',NULL),('87b5a9e2-5b32-4ec1-b4a2-289d0ddbb2cb','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',1,'Tham quan phố cổ và trải nghiệm đèn lồng Hội An',700000.00,15,2,20,'Tour Hội An 1 ngày','https://example.com/thumbs/hoian.jpg','active','1f2c3420-2b76-44d2-bdcb-b2b4161257ef',NULL),('93517704-0ce9-45f4-b3f9-7a3fcb2d70ec','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',3,'Trekking khám phá Tây Bắc',2000000.00,8,4,12,'Tour Tây Bắc 3 ngày','https://example.com/thumbs/taybac.jpg','active','d08c7253-1cde-4f9c-9f5e-d2dcf110ec63',NULL),('ab1bc5f4-c0ef-4c37-a986-3e387a1cb0f4','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',3,'Trekking Fansipan và khám phá Sa Pa',1800000.00,10,3,15,'Tour Sa Pa 3 ngày','https://example.com/thumbs/sapa.jpg','active','af5f81f3-9c9c-402c-84a2-1877341fc28e',NULL),('b18d881d-dbb9-4d8b-bbfc-1fe983dfe4ee','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',4,'Khám phá biển đảo Phú Quốc',2200000.00,14,4,25,'Tour Phú Quốc 4 ngày','https://example.com/thumbs/phuquoc.jpg','active','a8370e70-172b-4554-8d01-66085e1c1e84',NULL),('f4e8f6c9-d6ee-44a2-b8f1-3409c51a06cd','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','2026-03-15 01:12:04','2026-03-15 01:12:04',2,'Trải nghiệm không khí Đà Lạt mộng mơ',1200000.00,12,3,18,'Tour Đà Lạt 2 ngày','https://example.com/thumbs/dalat.jpg','active','63f45d4e-02b2-4e03-9101-bc82626d5d52',NULL);
/*!40000 ALTER TABLE `tours` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tours_image`
--

DROP TABLE IF EXISTS `tours_image`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tours_image` (
  `image_id` varchar(255) NOT NULL,
  `tour_id` varchar(255) NOT NULL,
  PRIMARY KEY (`image_id`,`tour_id`),
  KEY `fk_tourimg_tour` (`tour_id`),
  CONSTRAINT `fk_tourimg_image` FOREIGN KEY (`image_id`) REFERENCES `image` (`image_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tourimg_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tours_image`
--

LOCK TABLES `tours_image` WRITE;
/*!40000 ALTER TABLE `tours_image` DISABLE KEYS */;
/*!40000 ALTER TABLE `tours_image` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tours_start`
--

DROP TABLE IF EXISTS `tours_start`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tours_start` (
  `start_id` varchar(255) NOT NULL,
  `start_date` datetime NOT NULL,
  `is_active` bit(1) DEFAULT b'1',
  PRIMARY KEY (`start_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tours_start`
--

LOCK TABLES `tours_start` WRITE;
/*!40000 ALTER TABLE `tours_start` DISABLE KEYS */;
INSERT INTO `tours_start` VALUES ('1742f3bc-f40c-4db7-8604-34d62e0f49ed','2025-07-20 08:00:00',_binary ''),('2f9dfbd2-9f3b-4d8b-9f7e-cb8a7391cc82','2025-06-10 08:00:00',_binary '\0'),('344f97b2-7a4c-4cc9-bdf9-29c4fb91bf3d','2026-03-25 08:00:00',_binary ''),('3f8b10a7-24f4-4e0c-9d7a-7ee635c4771f','2025-07-01 08:00:00',_binary '\0'),('96f2e8ef-9534-4f62-90bb-2b82be6913f1','2025-08-10 08:00:00',_binary '\0'),('bb0a3b3b-0d3f-4266-a147-75d41e02c5e7','2025-09-01 08:00:00',_binary ''),('c29c66f6-3300-43a9-913d-48c264a3e8a1','2025-08-01 08:00:00',_binary ''),('db158812-48d9-4a4f-bd3d-94337b9239ca','2025-06-20 08:00:00',_binary ''),('df2e8e8d-72e3-41d0-8f9a-c14beedfb302','2025-08-20 08:00:00',_binary ''),('f6edbca0-900f-4dd0-9d35-55c8b83689e2','2025-07-10 08:00:00',_binary '\0'),('fdfddaad-69b3-4d64-85a2-632df4637de7','2025-06-01 08:00:00',_binary '');
/*!40000 ALTER TABLE `tours_start` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tours_start_mapping`
--

DROP TABLE IF EXISTS `tours_start_mapping`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tours_start_mapping` (
  `tour_id` varchar(255) NOT NULL,
  `start_id` varchar(255) NOT NULL,
  PRIMARY KEY (`tour_id`,`start_id`),
  KEY `fk_tsm_start` (`start_id`),
  CONSTRAINT `fk_tsm_start` FOREIGN KEY (`start_id`) REFERENCES `tours_start` (`start_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tsm_tour` FOREIGN KEY (`tour_id`) REFERENCES `tours` (`tour_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tours_start_mapping`
--

LOCK TABLES `tours_start_mapping` WRITE;
/*!40000 ALTER TABLE `tours_start_mapping` DISABLE KEYS */;
INSERT INTO `tours_start_mapping` VALUES ('87b5a9e2-5b32-4ec1-b4a2-289d0ddbb2cb','1742f3bc-f40c-4db7-8604-34d62e0f49ed'),('662da45f-c24e-4c93-8358-b890fd203957','344f97b2-7a4c-4cc9-bdf9-29c4fb91bf3d'),('b18d881d-dbb9-4d8b-bbfc-1fe983dfe4ee','bb0a3b3b-0d3f-4266-a147-75d41e02c5e7'),('7fc96a7a-feb5-4a7d-9cf9-e3f1e3edcc79','c29c66f6-3300-43a9-913d-48c264a3e8a1'),('ab1bc5f4-c0ef-4c37-a986-3e387a1cb0f4','db158812-48d9-4a4f-bd3d-94337b9239ca'),('f4e8f6c9-d6ee-44a2-b8f1-3409c51a06cd','df2e8e8d-72e3-41d0-8f9a-c14beedfb302'),('0cb97470-f7c1-4b5b-a7d4-199a0b0c2b76','fdfddaad-69b3-4d64-85a2-632df4637de7');
/*!40000 ALTER TABLE `tours_start_mapping` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_notifications`
--

DROP TABLE IF EXISTS `user_notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_notifications` (
  `user_id` varchar(255) NOT NULL,
  `notification_id` varchar(255) NOT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`user_id`,`notification_id`),
  KEY `fk_un_notif` (`notification_id`),
  CONSTRAINT `fk_un_notif` FOREIGN KEY (`notification_id`) REFERENCES `notifications` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_un_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_notifications`
--

LOCK TABLES `user_notifications` WRITE;
/*!40000 ALTER TABLE `user_notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_permissions`
--

DROP TABLE IF EXISTS `user_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_permissions` (
  `user_id` varchar(255) NOT NULL,
  `permission_id` varchar(255) NOT NULL,
  `granted_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `granted_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`,`permission_id`),
  KEY `fk_up_permission` (`permission_id`),
  KEY `fk_up_granted_by` (`granted_by`),
  CONSTRAINT `fk_up_granted_by` FOREIGN KEY (`granted_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL,
  CONSTRAINT `fk_up_permission` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`permission_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_up_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_permissions`
--

LOCK TABLES `user_permissions` WRITE;
/*!40000 ALTER TABLE `user_permissions` DISABLE KEYS */;
INSERT INTO `user_permissions` VALUES ('0103e8c7-9130-49b0-a504-cfe839fdb92c','bc85f0e3-4a31-4c95-b7c5-0c2b7cf6d35f','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','92891f45-e7fd-4d98-84e2-cb6b0b5a4179','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('223c20db-17fc-4b35-a7f7-2693a1a7c56f','67c235d0-9a84-4c6e-b1bc-65e82c96a12e','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('5de8e5fd-e181-44a6-ae3f-9a4a9a91c42a','63f45d4e-02b2-4e03-9101-bc82626d5d52','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('de6173f4-11c4-4641-a929-d5b2d4996b5f','0bb8b1be-b7a2-42aa-b105-e121a6a8e103','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('e61dc84b-3c08-4074-8c41-8e9c88ae21fc','b82e3c49-c55e-4f95-92ed-b7b8dd4b6a9f','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('e67004bb-f6c4-42c1-a3ee-b96f3c020f3c','c334a129-d5b5-498e-aaa0-034b123037e6','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('f034acb9-e06f-4a15-bd9e-92ec16d9f98d','baf47cd1-6c1f-4d89-8a50-1eaa9b1c9711','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6'),('f8be15c7-9c0a-4208-b191-55d7c665d8ae','e6dc7e1e-7c79-4d39-83f5-9f76a3be39f1','2026-03-15 01:12:04','1b529d74-089e-4a5b-8e0e-e1177e4dbdf6');
/*!40000 ALTER TABLE `user_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` varchar(255) NOT NULL,
  `role` varchar(255) DEFAULT 'user',
  `user_name` varchar(255) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `gender` bit(1) NOT NULL DEFAULT b'0',
  `address` varchar(255) DEFAULT 'direct',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `dob` datetime DEFAULT NULL,
  `status` varchar(255) DEFAULT 'active',
  `social_link` varchar(255) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `background` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('0103e8c7-9130-49b0-a504-cfe839fdb92c','user','ijones','Isla','Jones','isla@example.com','pass123','0867890123',_binary '\0','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1994-04-04 00:00:00','active',NULL,NULL,NULL),('1b529d74-089e-4a5b-8e0e-e1177e4dbdf6','user','dclark','David','Clark','david@example.com','pass123','0812345678',_binary '','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1991-03-22 00:00:00','active',NULL,NULL,NULL),('223c20db-17fc-4b35-a7f7-2693a1a7c56f','user','bjohnson','Bob','Johnson','bob@example.com','pass123','0911222333',_binary '','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1988-10-30 00:00:00','active',NULL,NULL,NULL),('29795ebe-a211-4ab0-9302-3b1ac63d182b','admin','tranhongphong','Trần','Phong','phongtranhong102@gmail.com','$2a$10$uibSFX5auAmJm9QMnYO30uXafmFTJ.9Jg6q/A0E34M9lOpugiseMe',NULL,_binary '\0',NULL,'2026-03-20 00:35:55','2026-03-20 00:37:03',NULL,'active',NULL,NULL,NULL),('5de8e5fd-e181-44a6-ae3f-9a4a9a91c42a','user','fwhite','Frank','White','frank@example.com','pass123','0834567890',_binary '','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1989-09-09 00:00:00','active',NULL,NULL,NULL),('a5d2e692-a004-4c04-aef8-6dcd2e403bed','user','hongphong','TranHong','Phong','tranhongphong102@gmail.com','$2a$10$Ri1RHKMHfVW9PvNHV7txMeOKdod7EukLzfm9moEX40TmKFRSDaVyi','0787649263',_binary '\0','Đà Nẵng','2026-03-20 21:51:35','2026-03-20 21:52:55','2004-05-05 00:00:00','active',NULL,NULL,NULL),('de6173f4-11c4-4641-a929-d5b2d4996b5f','user','asmith','Alice','Smith','alice@example.com','pass123','0987654321',_binary '\0','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1992-05-15 00:00:00','active',NULL,NULL,NULL),('e61dc84b-3c08-4074-8c41-8e9c88ae21fc','user','ghall','Grace','Hall','grace@example.com','pass123','0845678901',_binary '\0','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1996-06-06 00:00:00','active',NULL,NULL,NULL),('e67004bb-f6c4-42c1-a3ee-b96f3c020f3c','user','ejames','Emma','James','emma@example.com','pass123','0823456789',_binary '\0','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1993-11-11 00:00:00','active',NULL,NULL,NULL),('f034acb9-e06f-4a15-bd9e-92ec16d9f98d','user','jdoe','John','Doe','john@example.com','pass123','0123456789',_binary '','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1990-01-01 00:00:00','active',NULL,NULL,NULL),('f8be15c7-9c0a-4208-b191-55d7c665d8ae','user','cmiller','Carol','Miller','carol@example.com','pass123','0999888777',_binary '\0','direct','2026-03-15 01:12:04','2026-03-15 01:12:04','1995-07-07 00:00:00','active',NULL,NULL,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-21  0:25:28
