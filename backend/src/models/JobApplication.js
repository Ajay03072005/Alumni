const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const JobApplication = sequelize.define('JobApplication', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  status: {
    type: DataTypes.ENUM('applied', 'screening', 'interview', 'offer', 'hired', 'rejected', 'withdrawn'),
    defaultValue: 'applied'
  },
  coverLetter: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  resumeUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  portfolioUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  expectedSalary: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  availableStartDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  interviewDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  interviewNotes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  feedback: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  isViewed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  viewedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  jobId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'jobs',
      key: 'id'
    }
  }
}, {
  tableName: 'job_applications',
  indexes: [
    {
      fields: ['user_id', 'job_id'],
      unique: true
    },
    {
      fields: ['status']
    },
    {
      fields: ['is_viewed']
    },
    {
      fields: ['created_at']
    },
    {
      fields: ['interview_date']
    }
  ]
});

module.exports = JobApplication;