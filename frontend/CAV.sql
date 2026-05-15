-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: May 15, 2026 at 11:37 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.0.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `CAV`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `admin_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(50) DEFAULT 'admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`admin_id`, `full_name`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'CAV Admin', 'admin@cav.com', 'scrypt:32768:8:1$10wDLj4FpzVrKAYU$80e8b454005bfada80cbe7c380d5486a13a032e2cd32a2b2ee9ef3d49f6c74270063e6e22ca67820123e5f7fc0247e0de345815441c9cc49c1ea024eeba01643', 'admin', '2026-05-15 16:27:36');

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `booking_id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `package_name` varchar(100) NOT NULL,
  `guests` varchar(50) NOT NULL,
  `duration` varchar(50) NOT NULL,
  `package_price` decimal(10,2) NOT NULL,
  `customer_notes` text DEFAULT NULL,
  `booking_date` date NOT NULL,
  `booking_time_start` time NOT NULL,
  `booking_time_end` time NOT NULL,
  `booking_status` enum('Pending','Confirmed','Completed','Cancelled') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`booking_id`, `customer_id`, `package_name`, `guests`, `duration`, `package_price`, `customer_notes`, `booking_date`, `booking_time_start`, `booking_time_end`, `booking_status`, `created_at`, `updated_at`) VALUES
(1, 2, 'Solo package', '1 person', '15 mins', 1000.00, '', '2026-05-29', '14:00:00', '14:15:00', 'Pending', '2026-05-15 05:15:44', '2026-05-15 05:15:44'),
(2, 2, 'Solo package', '1 person', '15 mins', 1000.00, '', '2026-05-16', '18:00:00', '18:15:00', 'Pending', '2026-05-15 05:32:01', '2026-05-15 05:32:01'),
(3, 2, 'Solo package', '1 person', '15 mins', 1000.00, '', '2026-05-23', '18:00:00', '18:15:00', 'Pending', '2026-05-15 05:43:10', '2026-05-15 05:43:10'),
(4, 2, 'Me & U package', '2 person', '15 mins', 1000.00, '', '2026-05-30', '19:00:00', '19:15:00', 'Pending', '2026-05-15 07:15:16', '2026-05-15 07:15:16'),
(5, 2, 'Me & My friends package', '3-5 person', '15 mins', 1000.00, '', '2026-05-23', '18:00:00', '18:15:00', 'Completed', '2026-05-15 07:47:42', '2026-05-15 17:22:33'),
(6, 2, 'Birthday package', '1-6 person', '15 mins', 1000.00, '', '2026-05-30', '18:00:00', '18:15:00', 'Confirmed', '2026-05-15 17:13:14', '2026-05-15 17:22:09');

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `user_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`user_id`, `full_name`, `email`, `phone_number`, `date_of_birth`, `password_hash`, `created_at`) VALUES
(1, 'Test Customer', 'testcustomer@gmail.com', NULL, NULL, 'scrypt:32768:8:1$DSFdvEPlrI5sNUwF$f8d3a0291f7e803e1c0a7eee6c2cdc121dd5b7c0cc98a7336822365a91c8f0e5432681652ef28524b815bf90473576c2300d124ab4cd659831019d5ca3a3fe50', '2026-05-14 13:23:12'),
(2, 'Kyla Tomoc', 'kylatomoc7@gmail.com', '09636722347', '2004-04-13', 'scrypt:32768:8:1$IiIhpmKwbnEqbEZo$4b8596c6da00a95b1f0f3951a436e81e8f4f44abf819b22aaa918b0488d41ef118991ef5f8118dc6c2c42fe8ab854efff6989963a4eb98a3e4623a60039c6837', '2026-05-14 13:28:14');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `payment_id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `payment_method` varchar(50) NOT NULL DEFAULT 'GCash',
  `package_price` decimal(10,2) NOT NULL,
  `downpayment_amount` decimal(10,2) NOT NULL,
  `balance_amount` decimal(10,2) NOT NULL,
  `proof_of_payment` varchar(255) DEFAULT NULL,
  `payment_status` enum('Pending','Paid') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`payment_id`, `booking_id`, `payment_method`, `package_price`, `downpayment_amount`, `balance_amount`, `proof_of_payment`, `payment_status`, `created_at`, `updated_at`) VALUES
(1, 1, 'GCash', 1000.00, 500.00, 500.00, 'proof_57734c0fe29741138a817344c769201d_IMG_0398.jpg', 'Pending', '2026-05-15 05:15:44', '2026-05-15 05:15:44'),
(2, 2, 'GCash', 1000.00, 500.00, 500.00, 'proof_579c367b2b27424ca0cb3c8c038db5d7_IMG_0398.jpg', 'Pending', '2026-05-15 05:32:01', '2026-05-15 05:32:01'),
(3, 3, 'GCash', 1000.00, 500.00, 500.00, 'proof_de048ffe878944b8ae6057dd9ae926c1_IMG_0398.jpg', 'Pending', '2026-05-15 05:43:10', '2026-05-15 05:43:10'),
(4, 4, 'GCash', 1000.00, 500.00, 500.00, 'proof_bd1a84fe69d24013813f463b93b1fd13_IMG_0398.jpg', 'Pending', '2026-05-15 07:15:16', '2026-05-15 07:15:16'),
(5, 5, 'GCash', 1000.00, 500.00, 500.00, 'proof_b62a12b3df2f48d4b3841563962b1c0e_ky-diagram_2.png', 'Paid', '2026-05-15 07:47:42', '2026-05-15 17:22:35'),
(6, 6, 'GCash', 1000.00, 500.00, 500.00, 'proof_5254278b7b444e17a638eb7ea95781c5_ChatGPT_Image_May_15_2026_09_53_06_PM.png', 'Paid', '2026-05-15 17:13:14', '2026-05-15 17:22:12');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`admin_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`booking_id`),
  ADD KEY `customer_id` (`customer_id`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`payment_id`),
  ADD KEY `booking_id` (`booking_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `payment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`user_id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
