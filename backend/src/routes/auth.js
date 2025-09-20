const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');
const { 
  validateRegistration, 
  validateLogin, 
  validateProfileUpdate, 
  validatePasswordChange 
} = require('../middleware/validation');

// Authentication routes
router.post('/register', validateRegistration, authController.register);
router.post('/login', validateLogin, authController.login);
router.post('/logout', authController.logout);

// Protected routes (require authentication)
router.get('/profile', requireAuth, authController.getProfile);
router.get('/me', requireAuth, authController.getProfile); // Alias for compatibility
router.put('/profile', requireAuth, validateProfileUpdate, authController.updateProfile);
router.put('/change-password', requireAuth, validatePasswordChange, authController.changePassword);

// Test route to verify authentication
router.get('/verify', requireAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Token is valid',
    user: req.user
  });
});

module.exports = router;