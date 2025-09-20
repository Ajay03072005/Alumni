const { User, Event, EventRegistration, Job, JobApplication, Message } = require('../models');
const { validationResult } = require('express-validator');

// Get Alumni Dashboard
const getAlumniDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get alumni profile
    const alumni = await User.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });

    if (!alumni || alumni.role !== 'alumni') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Alumni access required.'
      });
    }

    // Get alumni's organized events
    const organizedEvents = await Event.findAll({
      where: { organizerId: userId },
      order: [['createdAt', 'DESC']],
      limit: 5,
      include: [{
        model: EventRegistration,
        as: 'registrations',
        attributes: ['id', 'status']
      }]
    });

    // Get alumni's posted jobs
    const postedJobs = await Job.findAll({
      where: { postedById: userId },
      order: [['createdAt', 'DESC']],
      limit: 5,
      include: [{
        model: JobApplication,
        as: 'applications',
        attributes: ['id', 'status']
      }]
    });

    // Get recent students who might need mentorship (from same major)
    const potentialMentees = await User.findAll({
      where: {
        role: 'student',
        major: alumni.major,
        isActive: true
      },
      attributes: ['id', 'firstName', 'lastName', 'expectedGraduation', 'profilePicture'],
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    // Get network statistics
    const networkStats = await User.count({
      where: {
        role: ['alumni', 'student'],
        major: alumni.major,
        isActive: true
      }
    });

    res.json({
      success: true,
      data: {
        profile: alumni,
        organizedEvents,
        postedJobs,
        potentialMentees,
        stats: {
          organizedEventsCount: organizedEvents.length,
          postedJobsCount: postedJobs.length,
          networkSize: networkStats,
          totalEventRegistrations: organizedEvents.reduce((sum, event) => 
            sum + (event.registrations?.length || 0), 0),
          totalJobApplications: postedJobs.reduce((sum, job) => 
            sum + (job.applications?.length || 0), 0)
        }
      }
    });

  } catch (error) {
    console.error('Alumni dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Create Event
const createEvent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const userId = req.user.userId;
    const eventData = {
      ...req.body,
      organizerId: userId,
      status: 'draft'
    };

    const event = await Event.create(eventData);

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: { event }
    });

  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Post Job
const postJob = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const userId = req.user.userId;
    const jobData = {
      ...req.body,
      postedById: userId,
      status: 'draft'
    };

    const job = await Job.create(jobData);

    res.status(201).json({
      success: true,
      message: 'Job posted successfully',
      data: { job }
    });

  } catch (error) {
    console.error('Post job error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get Alumni Network
const getAlumniNetwork = async (req, res) => {
  try {
    const { graduationYear, major, industry, company, city, page = 1, limit = 20 } = req.query;
    
    const whereClause = {
      role: 'alumni',
      isActive: true,
      profileVisibility: ['public', 'alumni_only']
    };

    // Add filters
    if (graduationYear) whereClause.graduationYear = graduationYear;
    if (major) whereClause.major = { [require('sequelize').Op.iLike]: `%${major}%` };
    if (industry) whereClause.industry = { [require('sequelize').Op.iLike]: `%${industry}%` };
    if (company) whereClause.company = { [require('sequelize').Op.iLike]: `%${company}%` };
    if (city) whereClause.city = { [require('sequelize').Op.iLike]: `%${city}%` };

    const offset = (page - 1) * limit;

    const { count, rows: alumni } = await User.findAndCountAll({
      where: whereClause,
      attributes: [
        'id', 'firstName', 'lastName', 'profilePicture', 'bio',
        'graduationYear', 'degree', 'major', 'company', 'position',
        'industry', 'city', 'state', 'country', 'linkedin', 'website'
      ],
      offset,
      limit: parseInt(limit),
      order: [['graduationYear', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        alumni,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        }
      }
    });

  } catch (error) {
    console.error('Alumni network error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get Students for Mentorship
const getStudentsForMentorship = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { major, graduationYear, page = 1, limit = 10 } = req.query;
    
    // Get alumni's profile to match students
    const alumni = await User.findByPk(userId, {
      attributes: ['major', 'industry', 'company']
    });

    const whereClause = {
      role: 'student',
      isActive: true,
      profileVisibility: ['public', 'alumni_only']
    };

    // Prioritize students from same major if no specific major requested
    if (major) {
      whereClause.major = { [require('sequelize').Op.iLike]: `%${major}%` };
    } else if (alumni.major) {
      whereClause.major = { [require('sequelize').Op.iLike]: `%${alumni.major}%` };
    }

    if (graduationYear) whereClause.expectedGraduation = graduationYear;

    const offset = (page - 1) * limit;

    const { count, rows: students } = await User.findAndCountAll({
      where: whereClause,
      attributes: [
        'id', 'firstName', 'lastName', 'profilePicture', 'bio',
        'expectedGraduation', 'degree', 'major', 'gpa', 'city', 'state'
      ],
      offset,
      limit: parseInt(limit),
      order: [['expectedGraduation', 'ASC']]
    });

    res.json({
      success: true,
      data: {
        students,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          pages: Math.ceil(count / limit)
        },
        matchCriteria: {
          majorMatch: alumni.major,
          industryExpertise: alumni.industry,
          companyExperience: alumni.company
        }
      }
    });

  } catch (error) {
    console.error('Students for mentorship error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Manage Event Registrations
const manageEventRegistrations = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.user.userId;

    // Verify alumni owns this event
    const event = await Event.findOne({
      where: { id: eventId, organizerId: userId }
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found or access denied'
      });
    }

    // Get all registrations for this event
    const registrations = await EventRegistration.findAll({
      where: { eventId },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email', 'role', 'profilePicture']
      }],
      order: [['registrationDate', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        event: {
          id: event.id,
          title: event.title,
          startDateTime: event.startDateTime,
          maxAttendees: event.maxAttendees
        },
        registrations,
        stats: {
          totalRegistrations: registrations.length,
          pending: registrations.filter(r => r.status === 'pending').length,
          confirmed: registrations.filter(r => r.status === 'confirmed').length,
          attended: registrations.filter(r => r.attendanceStatus === 'present').length
        }
      }
    });

  } catch (error) {
    console.error('Manage event registrations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Manage Job Applications
const manageJobApplications = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.userId;

    // Verify alumni owns this job
    const job = await Job.findOne({
      where: { id: jobId, postedById: userId }
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found or access denied'
      });
    }

    // Get all applications for this job
    const applications = await JobApplication.findAll({
      where: { jobId },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email', 'role', 'profilePicture', 'degree', 'major', 'expectedGraduation']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        job: {
          id: job.id,
          title: job.title,
          company: job.company,
          status: job.status
        },
        applications,
        stats: {
          totalApplications: applications.length,
          applied: applications.filter(a => a.status === 'applied').length,
          screening: applications.filter(a => a.status === 'screening').length,
          interview: applications.filter(a => a.status === 'interview').length,
          hired: applications.filter(a => a.status === 'hired').length
        }
      }
    });

  } catch (error) {
    console.error('Manage job applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getAlumniDashboard,
  createEvent,
  postJob,
  getAlumniNetwork,
  getStudentsForMentorship,
  manageEventRegistrations,
  manageJobApplications
};