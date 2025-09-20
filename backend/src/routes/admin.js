const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/auth');
const { body } = require('express-validator');

// All routes require admin authentication
router.use(requireAdmin);

// Admin Dashboard and Analytics
router.get('/dashboard', adminController.getAdminDashboard);
router.get('/analytics', adminController.getPlatformAnalytics);

// User Management
router.get('/users', adminController.getAllUsers);
router.put('/users/:userId/status', [
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  body('isVerified').optional().isBoolean().withMessage('isVerified must be a boolean')
], adminController.updateUserStatus);

// Event Management
router.get('/events', adminController.getAllEvents);
router.put('/events/:eventId/status', [
  body('status').isIn(['draft', 'published', 'cancelled', 'completed']).withMessage('Invalid event status')
], adminController.updateEventStatus);

// Job Management
router.get('/jobs', adminController.getAllJobs);

module.exports = router;