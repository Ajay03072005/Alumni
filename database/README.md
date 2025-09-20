# Alumni Platform Database Setup Guide

## Prerequisites
- MySQL 8.0 or higher installed
- Node.js and npm installed

## Database Setup Steps

### 1. Install MySQL (if not already installed)
Download and install MySQL from [https://dev.mysql.com/downloads/mysql/](https://dev.mysql.com/downloads/mysql/)

### 2. Create Database
Login to MySQL as root and run the initialization script:

```bash
mysql -u root -p < database/init.sql
```

Or manually create the database:
```sql
CREATE DATABASE alumni_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Configure Environment Variables
Copy the `.env.example` file to `.env` in the backend directory and update the database credentials:

```bash
cp backend/.env.example backend/.env
```

Update the following variables in `.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=alumni_platform
DB_USER=root
DB_PASSWORD=your_mysql_password
```

### 4. Install Dependencies and Start Server
```bash
cd backend
npm install
npm run dev
```

The Sequelize models will automatically create the database tables when the server starts.

## Database Schema Overview

### Core Tables:
- **users** - Alumni, students, and admin profiles
- **events** - Alumni events and meetings
- **jobs** - Job postings and career opportunities
- **messages** - Direct messaging system
- **conversations** - Group and private conversations

### Junction Tables:
- **event_registrations** - User event registration tracking
- **job_applications** - Job application management
- **conversation_participants** - Conversation membership

### Key Features:
- **Authentication**: JWT-based with role-based access control
- **File Storage**: Profile pictures, event images, job attachments
- **Real-time**: Socket.io for live messaging and notifications
- **Search**: Full-text search capabilities for alumni directory
- **Analytics**: Event attendance, job application tracking

## Sample Data
The `init.sql` file contains commented sample data that can be uncommented and inserted after the tables are created by Sequelize.

## Database Maintenance
- Regular backups recommended
- Monitor table sizes and performance
- Consider partitioning for large message/event tables
- Implement data retention policies for old messages/events