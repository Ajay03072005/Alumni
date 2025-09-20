const { Sequelize } = require('sequelize');
require('dotenv').config();

// Function to create database if it doesn't exist
const createDatabaseIfNotExists = async () => {
  if (process.env.DB_PASSWORD) {
    try {
      // Connect to MySQL without specifying database to create it
      const tempSequelize = new Sequelize({
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        dialect: 'mysql',
        logging: false
      });

      // Create database if it doesn't exist
      await tempSequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'alumni_platform'}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
      console.log(`✅ Database '${process.env.DB_NAME || 'alumni_platform'}' created or already exists.`);
      
      await tempSequelize.close();
    } catch (error) {
      console.error('❌ Error creating database:', error.message);
      throw error;
    }
  }
};

// Create Sequelize instance - Use SQLite for development if MySQL is not available
const getDatabaseConfig = () => {
  // If no DB_PASSWORD is set and we're in development, use SQLite
  if (process.env.NODE_ENV === 'development' && !process.env.DB_PASSWORD) {
    console.log('🔄 Using SQLite for development (MySQL not configured)');
    return {
      dialect: 'sqlite',
      storage: './database/alumni_platform.db',
      logging: console.log,
      define: {
        timestamps: true,
        underscored: true,
        freezeTableName: true
      }
    };
  }
  
  // Otherwise use MySQL configuration
  console.log('🔄 Using MySQL database configuration');
  return {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_NAME || 'alumni_platform',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true
    }
  };
};

const sequelize = new Sequelize(getDatabaseConfig());

// Initialize database
const initializeDatabase = async () => {
  try {
    // Create database if using MySQL
    await createDatabaseIfNotExists();
    
    // Test database connection
    await sequelize.authenticate();
    const dialect = sequelize.getDialect();
    console.log(`✅ ${dialect.toUpperCase()} database connection established successfully.`);
    
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to database:', error.message);
    if (error.message.includes('Access denied')) {
      console.error('💡 Tip: Check your database credentials in the .env file');
      console.error('💡 For development, you can leave DB_PASSWORD empty to use SQLite');
    }
    throw error;
  }
};

// Sync database models
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Database models synchronized successfully.');
  } catch (error) {
    console.error('❌ Error synchronizing database models:', error.message);
    throw error;
  }
};

module.exports = {
  sequelize,
  initializeDatabase,
  syncDatabase
};