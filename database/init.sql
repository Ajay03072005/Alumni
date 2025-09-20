-- Alumni Association Platform Database Setup
-- This script creates the database and user for the alumni platform

-- Create database
CREATE DATABASE IF NOT EXISTS alumni_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create a dedicated user for the application (optional but recommended)
-- Replace 'your_password' with a strong password
-- CREATE USER 'alumni_user'@'localhost' IDENTIFIED BY 'your_password';
-- GRANT ALL PRIVILEGES ON alumni_platform.* TO 'alumni_user'@'localhost';

-- Use the database
USE alumni_platform;

-- Show tables (will be empty initially, Sequelize will create them)
SHOW TABLES;

-- Additional indexes for performance (Sequelize will create these automatically)
-- These are just for reference

-- Sample data (uncomment to insert sample data after models are synced)
/*
-- Sample admin user (password: admin123)
INSERT INTO users (firstName, lastName, email, password, role, status, graduationYear, degree, major, createdAt, updatedAt) 
VALUES (
  'Admin', 
  'User', 
  'admin@alumni.college.edu', 
  '$2b$10$rZYx9QmqWZx9QmqWZx9QmqW', 
  'admin', 
  'active', 
  2020, 
  'Bachelor', 
  'Computer Science',
  NOW(),
  NOW()
);

-- Sample alumni user (password: user123)
INSERT INTO users (firstName, lastName, email, password, role, status, graduationYear, degree, major, createdAt, updatedAt) 
VALUES (
  'John', 
  'Doe', 
  'john.doe@gmail.com', 
  '$2b$10$rZYx9QmqWZx9QmqWZx9QmqW', 
  'alumni', 
  'active', 
  2018, 
  'Bachelor', 
  'Business Administration',
  NOW(),
  NOW()
);

-- Sample current student (password: student123)
INSERT INTO users (firstName, lastName, email, password, role, status, expectedGraduation, degree, major, createdAt, updatedAt) 
VALUES (
  'Jane', 
  'Smith', 
  'jane.smith@college.edu', 
  '$2b$10$rZYx9QmqWZx9QmqWZx9QmqW', 
  'student', 
  'active', 
  2025, 
  'Bachelor', 
  'Engineering',
  NOW(),
  NOW()
);
*/