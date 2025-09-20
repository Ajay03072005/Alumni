const express = require('express');
const router = express.Router();
const alumniController = require('../controllers/alumniController');
const { requireAlumni } = require('../middleware/auth');
const { body } = require('express-validator');

// All routes require alumni authentication
router.use(requireAlumni);

// Alumni Dashboard
router.get('/dashboard', alumniController.getAlumniDashboard);

// Event Management
router.post('/events', [
  body('title').notEmpty().withMessage('Event title is required'),
  body('description').optional().isLength({ max: 2000 }).withMessage('Description must not exceed 2000 characters'),
  body('startDateTime').isISO8601().withMessage('Start date time must be valid'),
  body('endDateTime').isISO8601().withMessage('End date time must be valid'),
  body('eventType').isIn(['reunion', 'networking', 'workshop', 'seminar', 'social', 'career', 'sports', 'other']).withMessage('Invalid event type'),
  body('location').optional().isLength({ max: 200 }).withMessage('Location must not exceed 200 characters'),
  body('maxAttendees').optional().isInt({ min: 1 }).withMessage('Max attendees must be a positive number'),
  body('ticketPrice').optional().isDecimal({ decimal_digits: '0,2' }).withMessage('Ticket price must be valid')
], alumniController.createEvent);

router.get('/events/:eventId/registrations', alumniController.manageEventRegistrations);

// Job Management
router.post('/jobs', [
  body('title').notEmpty().withMessage('Job title is required'),
  body('description').notEmpty().withMessage('Job description is required'),
  body('company').notEmpty().withMessage('Company name is required'),
  body('jobType').isIn(['full-time', 'part-time', 'contract', 'internship', 'freelance', 'remote']).withMessage('Invalid job type'),
  body('experienceLevel').isIn(['entry', 'mid', 'senior', 'executive']).withMessage('Invalid experience level'),
  body('location').optional().isLength({ max: 100 }).withMessage('Location must not exceed 100 characters'),
  body('salaryMin').optional().isInt({ min: 0 }).withMessage('Minimum salary must be positive'),
  body('salaryMax').optional().isInt({ min: 0 }).withMessage('Maximum salary must be positive'),
  body('applicationDeadline').optional().isISO8601().withMessage('Application deadline must be valid')
], alumniController.postJob);

router.get('/jobs/:jobId/applications', alumniController.manageJobApplications);

// Network
router.get('/network', alumniController.getAlumniNetwork);
router.get('/mentorship/students', alumniController.getStudentsForMentorship);

module.exports = router;