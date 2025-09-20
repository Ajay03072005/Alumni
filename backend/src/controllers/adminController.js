const { User, Event, Job, EventRegistration, JobApplication, Message, Conversation } = require('../models');
const { validationResult } = require('express-validator');
const { Op } = require('sequelize');

// Get Admin Dashboard
const getAdminDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Verify admin access
    const admin = await User.findByPk(userId);
    if (!admin || admin.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin access required.'
      });
    }

    // Get platform statistics
    const stats = await Promise.all([
      User.count({ where: { role: 'student', isActive: true } }),
      User.count({ where: { role: 'alumni', isActive: true } }),
      User.count({ where: { role: 'faculty', isActive: true } }),
      Event.count({ where: { status: 'published' } }),
      Job.count({ where: { status: 'active' } }),
      EventRegistration.count(),
      JobApplication.count(),
      Message.count()
    ]);

    const [
      activeStudents,
      activeAlumni,
      activeFaculty,
      publishedEvents,
      activeJobs,
      totalRegistrations,
      totalApplications,
      totalMessages
    ] = stats;

    // Get recent registrations (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentRegistrations = await User.count({
      where: {
        createdAt: { [Op.gte]: thirtyDaysAgo },
        isActive: true
      }
    });

    // Get pending events for approval
    const pendingEvents = await Event.findAll({
      where: { status: 'draft' },
      include: [{
        model: User,
        as: 'organizer',
        attributes: ['firstName', 'lastName', 'email']
      }],
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    // Get recent users for review
    const recentUsers = await User.findAll({
      where: {
        createdAt: { [Op.gte]: thirtyDaysAgo }
      },
      attributes: ['id', 'firstName', 'lastName', 'email', 'role', 'isActive', 'isVerified', 'createdAt'],
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      data: {
        stats: {
          users: {
            students: activeStudents,
            alumni: activeAlumni,
            faculty: activeFaculty,
            total: activeStudents + activeAlumni + activeFaculty,
            recentRegistrations
          },
          content: {
            events: publishedEvents,
            jobs: activeJobs,
            eventRegistrations: totalRegistrations,
            jobApplications: totalApplications,
            messages: totalMessages
          }
        },
        pendingEvents,
        recentUsers
      }
    });

  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get All Users with Filters
const getAllUsers = async (req, res) => {
  try {
    const { 
      role, 
      isActive, 
      isVerified, 
      search, 
      major, 
      graduationYear, 
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'DESC'
    } = req.query;

    const whereClause = {};
    
    // Apply filters
    if (role) whereClause.role = role;
    if (isActive !== undefined) whereClause.isActive = isActive === 'true';
    if (isVerified !== undefined) whereClause.isVerified = isVerified === 'true';
    if (major) whereClause.major = { [Op.iLike]: `%${major}%` };
    if (graduationYear) whereClause.graduationYear = graduationYear;
    
    // Search in name and email
    if (search) {
      whereClause[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;

    const { count, rows: users } = await User.findAndCountAll({
      where: whereClause,
      attributes: { exclude: ['password'] },
      offset,
      limit: parseInt(limit),
      order: [[sortBy, sortOrder.toUpperCase()]]
    });

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      }
    });

  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update User Status
const updateUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isActive, isVerified } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent admins from deactivating themselves
    if (userId == req.user.userId && isActive === false) {
      return res.status(400).json({
        success: false,
        message: 'Cannot deactivate your own account'
      });
    }

    const updateData = {};
    if (isActive !== undefined) updateData.isActive = isActive;
    if (isVerified !== undefined) updateData.isVerified = isVerified;

    await user.update(updateData);

    res.json({
      success: true,
      message: 'User status updated successfully',
      data: { 
        user: {
          id: user.id,
          email: user.email,
          isActive: user.isActive,
          isVerified: user.isVerified
        }
      }
    });

  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get All Events for Management
const getAllEvents = async (req, res) => {
  try {
    const { 
      status, 
      eventType, 
      organizerId, 
      search, 
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'DESC'
    } = req.query;

    const whereClause = {};
    
    if (status) whereClause.status = status;
    if (eventType) whereClause.eventType = eventType;
    if (organizerId) whereClause.organizerId = organizerId;
    
    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;

    const { count, rows: events } = await Event.findAndCountAll({
      where: whereClause,
      include: [{
        model: User,
        as: 'organizer',
        attributes: ['firstName', 'lastName', 'email', 'role']
      }, {
        model: EventRegistration,
        as: 'registrations',
        attributes: ['id', 'status']
      }],
      offset,
      limit: parseInt(limit),
      order: [[sortBy, sortOrder.toUpperCase()]]
    });

    res.json({
      success: true,
      data: {
        events,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      }
    });

  } catch (error) {
    console.error('Get all events error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update Event Status
const updateEventStatus = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { status } = req.body;

    const validStatuses = ['draft', 'published', 'cancelled', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be one of: ' + validStatuses.join(', ')
      });
    }

    const event = await Event.findByPk(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    await event.update({ status });

    res.json({
      success: true,
      message: 'Event status updated successfully',
      data: { 
        event: {
          id: event.id,
          title: event.title,
          status: event.status
        }
      }
    });

  } catch (error) {
    console.error('Update event status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get All Jobs for Management
const getAllJobs = async (req, res) => {
  try {
    const { 
      status, 
      jobType, 
      postedById, 
      search, 
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'DESC'
    } = req.query;

    const whereClause = {};
    
    if (status) whereClause.status = status;
    if (jobType) whereClause.jobType = jobType;
    if (postedById) whereClause.postedById = postedById;
    
    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { company: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;

    const { count, rows: jobs } = await Job.findAndCountAll({
      where: whereClause,
      include: [{
        model: User,
        as: 'postedBy',
        attributes: ['firstName', 'lastName', 'email', 'role']
      }, {
        model: JobApplication,
        as: 'applications',
        attributes: ['id', 'status']
      }],
      offset,
      limit: parseInt(limit),
      order: [[sortBy, sortOrder.toUpperCase()]]
    });

    res.json({
      success: true,
      data: {
        jobs,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      }
    });

  } catch (error) {
    console.error('Get all jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Platform Analytics
const getPlatformAnalytics = async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const daysAgo = parseInt(period);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);

    // User registration trends
    const userRegistrations = await User.findAll({
      where: {
        createdAt: { [Op.gte]: startDate }
      },
      attributes: [
        [User.sequelize.fn('DATE', User.sequelize.col('created_at')), 'date'],
        [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count'],
        'role'
      ],
      group: [User.sequelize.fn('DATE', User.sequelize.col('created_at')), 'role'],
      order: [[User.sequelize.fn('DATE', User.sequelize.col('created_at')), 'ASC']]
    });

    // Event participation trends
    const eventParticipation = await EventRegistration.findAll({
      where: {
        registrationDate: { [Op.gte]: startDate }
      },
      attributes: [
        [EventRegistration.sequelize.fn('DATE', EventRegistration.sequelize.col('registration_date')), 'date'],
        [EventRegistration.sequelize.fn('COUNT', EventRegistration.sequelize.col('id')), 'count']
      ],
      group: [EventRegistration.sequelize.fn('DATE', EventRegistration.sequelize.col('registration_date'))],
      order: [[EventRegistration.sequelize.fn('DATE', EventRegistration.sequelize.col('registration_date')), 'ASC']]
    });

    // Job application trends
    const jobApplicationTrends = await JobApplication.findAll({
      where: {
        createdAt: { [Op.gte]: startDate }
      },
      attributes: [
        [JobApplication.sequelize.fn('DATE', JobApplication.sequelize.col('created_at')), 'date'],
        [JobApplication.sequelize.fn('COUNT', JobApplication.sequelize.col('id')), 'count']
      ],
      group: [JobApplication.sequelize.fn('DATE', JobApplication.sequelize.col('created_at'))],
      order: [[JobApplication.sequelize.fn('DATE', JobApplication.sequelize.col('created_at')), 'ASC']]
    });

    // Popular majors
    const popularMajors = await User.findAll({
      where: {
        major: { [Op.not]: null },
        isActive: true
      },
      attributes: [
        'major',
        [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count']
      ],
      group: ['major'],
      order: [[User.sequelize.fn('COUNT', User.sequelize.col('id')), 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      data: {
        period: `${daysAgo} days`,
        userRegistrations,
        eventParticipation,
        jobApplicationTrends,
        popularMajors
      }
    });

  } catch (error) {
    console.error('Platform analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getAdminDashboard,
  getAllUsers,
  updateUserStatus,
  getAllEvents,
  updateEventStatus,
  getAllJobs,
  getPlatformAnalytics
};