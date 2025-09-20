const { sequelize, initializeDatabase, syncDatabase } = require('../config/database');

// Import all models
const User = require('./User');
const Event = require('./Event');
const Job = require('./Job');
const Message = require('./Message');
const Conversation = require('./Conversation');
const EventRegistration = require('./EventRegistration');
const JobApplication = require('./JobApplication');
const ConversationParticipant = require('./ConversationParticipant');

// Define associations

// User associations
User.hasMany(Event, { foreignKey: 'organizerId', as: 'organizedEvents' });
User.hasMany(Job, { foreignKey: 'postedById', as: 'postedJobs' });
User.hasMany(Message, { foreignKey: 'senderId', as: 'sentMessages' });
User.hasMany(Message, { foreignKey: 'receiverId', as: 'receivedMessages' });
User.hasMany(Conversation, { foreignKey: 'createdById', as: 'createdConversations' });
User.hasMany(EventRegistration, { foreignKey: 'userId', as: 'eventRegistrations' });
User.hasMany(JobApplication, { foreignKey: 'userId', as: 'jobApplications' });
User.hasMany(ConversationParticipant, { foreignKey: 'userId', as: 'conversationParticipants' });

// Event associations
Event.belongsTo(User, { foreignKey: 'organizerId', as: 'organizer' });
Event.hasMany(EventRegistration, { foreignKey: 'eventId', as: 'registrations' });

// Job associations
Job.belongsTo(User, { foreignKey: 'postedById', as: 'postedBy' });
Job.hasMany(JobApplication, { foreignKey: 'jobId', as: 'applications' });

// Message associations
Message.belongsTo(User, { foreignKey: 'senderId', as: 'sender' });
Message.belongsTo(User, { foreignKey: 'receiverId', as: 'receiver' });
Message.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });
Message.belongsTo(Message, { foreignKey: 'replyToId', as: 'replyTo' });
Message.hasMany(Message, { foreignKey: 'replyToId', as: 'replies' });

// Conversation associations
Conversation.belongsTo(User, { foreignKey: 'createdById', as: 'createdBy' });
Conversation.hasMany(Message, { foreignKey: 'conversationId', as: 'messages' });
Conversation.hasMany(ConversationParticipant, { foreignKey: 'conversationId', as: 'participants' });

// EventRegistration associations
EventRegistration.belongsTo(User, { foreignKey: 'userId', as: 'user' });
EventRegistration.belongsTo(Event, { foreignKey: 'eventId', as: 'event' });

// JobApplication associations
JobApplication.belongsTo(User, { foreignKey: 'userId', as: 'user' });
JobApplication.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

// ConversationParticipant associations
ConversationParticipant.belongsTo(User, { foreignKey: 'userId', as: 'user' });
ConversationParticipant.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });

// Many-to-many associations through junction tables
User.belongsToMany(Event, { 
  through: EventRegistration, 
  foreignKey: 'userId', 
  otherKey: 'eventId', 
  as: 'registeredEvents' 
});

Event.belongsToMany(User, { 
  through: EventRegistration, 
  foreignKey: 'eventId', 
  otherKey: 'userId', 
  as: 'registeredUsers' 
});

User.belongsToMany(Job, { 
  through: JobApplication, 
  foreignKey: 'userId', 
  otherKey: 'jobId', 
  as: 'appliedJobs' 
});

Job.belongsToMany(User, { 
  through: JobApplication, 
  foreignKey: 'jobId', 
  otherKey: 'userId', 
  as: 'applicants' 
});

User.belongsToMany(Conversation, { 
  through: ConversationParticipant, 
  foreignKey: 'userId', 
  otherKey: 'conversationId', 
  as: 'conversations' 
});

Conversation.belongsToMany(User, { 
  through: ConversationParticipant, 
  foreignKey: 'conversationId', 
  otherKey: 'userId', 
  as: 'users' 
});

module.exports = {
  sequelize,
  initializeDatabase,
  syncDatabase,
  User,
  Event,
  Job,
  Message,
  Conversation,
  EventRegistration,
  JobApplication,
  ConversationParticipant
};