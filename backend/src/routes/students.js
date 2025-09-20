const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { requireStudent, requireAuth } = require('../middleware/auth');
const { body } = require('express-validator');

// All routes require student authentication
router.use(requireStudent);

// Student Dashboard
router.get('/dashboard', studentController.getStudentDashboard);

// Academic Information
router.get('/academic', studentController.getAcademicInfo);

// Alumni Network and Mentorship
router.get('/alumni/mentors', studentController.searchAlumniMentors);

// Job Applications
router.post('/jobs/:jobId/apply', [
  body('coverLetter').optional().isLength({ max: 1000 }).withMessage('Cover letter must not exceed 1000 characters'),
  body('resumeUrl').optional().isURL().withMessage('Resume URL must be valid'),
  body('portfolioUrl').optional().isURL().withMessage('Portfolio URL must be valid'),
  body('expectedSalary').optional().isInt({ min: 0 }).withMessage('Expected salary must be a positive number'),
  body('availableStartDate').optional().isISO8601().withMessage('Available start date must be a valid date')
], studentController.applyForJob);

// Event Registration
router.post('/events/:eventId/register', studentController.registerForEvent);

module.exports = router;