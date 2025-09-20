const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Event = sequelize.define('Event', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  eventType: {
    type: DataTypes.ENUM('reunion', 'networking', 'workshop', 'seminar', 'social', 'career', 'sports', 'other'),
    defaultValue: 'other'
  },
  startDateTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDateTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  venue: {
    type: DataTypes.STRING,
    allowNull: true
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  city: {
    type: DataTypes.STRING,
    allowNull: true
  },
  state: {
    type: DataTypes.STRING,
    allowNull: true
  },
  country: {
    type: DataTypes.STRING,
    allowNull: true
  },
  isVirtual: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  virtualLink: {
    type: DataTypes.STRING,
    allowNull: true
  },
  maxAttendees: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  registrationDeadline: {
    type: DataTypes.DATE,
    allowNull: true
  },
  ticketPrice: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'USD'
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'cancelled', 'completed'),
    defaultValue: 'draft'
  },
  isPublic: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  requiresApproval: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  tags: {
    type: DataTypes.JSON,
    allowNull: true
  },
  organizerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'events',
  indexes: [
    {
      fields: ['start_date_time']
    },
    {
      fields: ['event_type']
    },
    {
      fields: ['city']
    },
    {
      fields: ['status']
    },
    {
      fields: ['organizer_id']
    }
  ]
});

module.exports = Event;