const { User, Event, EventRegistration, Job, JobApplication } = require('../models');
const { validationResult } = require('express-validator');

// Get Student Dashboard
const getStudentDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get student profile
    const student = await User.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });

    if (!student || student.role !== 'student') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Student access required.'
      });
    }

    // Get upcoming events
    const upcomingEvents = await Event.findAll({
      where: {
        startDateTime: {
          [require('sequelize').Op.gte]: new Date()
        },
        status: 'published'
      },
      limit: 5,
      order: [['startDateTime', 'ASC']],
      include: [{
        model: User,
        as: 'organizer',
        attributes: ['firstName', 'lastName', 'email']
      }]
    });

    // Get student's event registrations
    const myRegistrations = await EventRegistration.findAll({
      where: { userId },
      include: [{
        model: Event,
        as: 'event',
        attributes: ['id', 'title', 'startDateTime', 'endDateTime', 'location']
      }],
      order: [['registrationDate', 'DESC']],
      limit: 5
    });

    // Get recent job postings
    const recentJobs = await Job.findAll({
      where: {
        status: 'active',
        experienceLevel: ['entry', 'mid'] // Focus on entry and mid-level for students
      },
      limit: 10,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'title', 'company', 'location', 'jobType', 'createdAt']
    });

    // Get student's job applications
    const myApplications = await JobApplication.findAll({
      where: { userId },
      include: [{
        model: Job,
        as: 'job',
        attributes: ['id', 'title', 'company', 'status']
      }],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    res.json({
      success: true,
      data: {
        profile: student,
        upcomingEvents,
        myRegistrations,
        recentJobs,
        myApplications,
        stats: {
          totalRegistrations: myRegistrations.length,
          totalApplications: myApplications.length,
          upcomingEventsCount: upcomingEvents.length
        }
      }
    });

  } catch (error) {
    console.error('Student dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get Academic Information (placeholder for future integration)
const getAcademicInfo = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const student = await User.findByPk(userId, {
      attributes: ['id', 'studentId', 'degree', 'major', 'expectedGraduation', 'gpa']
    });

    if (!student || student.role !== 'student') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Student access required.'
      });
    }

    // TODO: Integrate with academic system to get:
    // - Current courses
    // - Grades
    // - Academic calendar
    // - Course schedules
    // - Academic advisors

    res.json({
      success: true,
      data: {
        academicInfo: {
          studentId: student.studentId,
          degree: student.degree,
          major: student.major,
          expectedGraduation: student.expectedGraduation,
          gpa: student.gpa,
          // Placeholder data
          currentSemester: 'Fall 2025',
          totalCredits: 90,
          remainingCredits: 30,
          academicStanding: 'Good Standing'
        },
        message: 'Academic system integration pending'
      }
    });

  } catch (error) {
    console.error('Academic info error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Search Alumni for Mentorship
const searchAlumniMentors = async (req, res) => {
  try {
    const { major, industry, company, city, page = 1, limit = 10 } = req.query;
    
    const whereClause = {
      role: 'alumni',
      isActive: true,
      profileVisibility: ['public', 'alumni_only']
    };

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
        'industry', 'city', 'state', 'country', 'linkedin'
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
    console.error('Alumni search error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Apply for Job
const applyForJob = async (req, res) => {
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
    const { jobId } = req.params;
    const { coverLetter, resumeUrl, portfolioUrl, expectedSalary, availableStartDate } = req.body;

    // Check if job exists and is active
    const job = await Job.findByPk(jobId);
    if (!job || job.status !== 'active') {
      return res.status(404).json({
        success: false,
        message: 'Job not found or no longer active'
      });
    }

    // Check if student has already applied
    const existingApplication = await JobApplication.findOne({
      where: { userId, jobId }
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    // Create job application
    const application = await JobApplication.create({
      userId,
      jobId,
      coverLetter,
      resumeUrl,
      portfolioUrl,
      expectedSalary,
      availableStartDate,
      status: 'applied'
    });

    // Update job application count
    await job.increment('applicationCount');

    res.status(201).json({
      success: true,
      message: 'Job application submitted successfully',
      data: { application }
    });

  } catch (error) {
    console.error('Job application error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Register for Event
const registerForEvent = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { eventId } = req.params;

    // Check if event exists and is published
    const event = await Event.findByPk(eventId);
    if (!event || event.status !== 'published') {
      return res.status(404).json({
        success: false,
        message: 'Event not found or not available for registration'
      });
    }

    // Check if registration deadline has passed
    if (event.registrationDeadline && new Date() > event.registrationDeadline) {
      return res.status(400).json({
        success: false,
        message: 'Registration deadline has passed'
      });
    }

    // Check if event is full
    if (event.maxAttendees) {
      const currentRegistrations = await EventRegistration.count({
        where: { eventId, status: ['pending', 'confirmed'] }
      });
      
      if (currentRegistrations >= event.maxAttendees) {
        return res.status(400).json({
          success: false,
          message: 'Event is full'
        });
      }
    }

    // Check if student is already registered
    const existingRegistration = await EventRegistration.findOne({
      where: { userId, eventId }
    });

    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this event'
      });
    }

    // Create event registration
    const registration = await EventRegistration.create({
      userId,
      eventId,
      status: event.requiresApproval ? 'pending' : 'confirmed',
      registrationDate: new Date(),
      paymentStatus: event.ticketPrice > 0 ? 'pending' : 'completed',
      amountPaid: event.ticketPrice || 0
    });

    res.status(201).json({
      success: true,
      message: 'Event registration successful',
      data: { registration }
    });

  } catch (error) {
    console.error('Event registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getStudentDashboard,
  getAcademicInfo,
  searchAlumniMentors,
  applyForJob,
  registerForEvent
};