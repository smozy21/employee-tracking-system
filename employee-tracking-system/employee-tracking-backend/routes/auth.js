const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// User registration
router.post('/register', authController.register);

// User login
router.post('/login', authController.login);

// Token refresh (not implemented; stub)
router.post('/refresh', (req, res) => {
  return res.status(501).json({ message: 'Not implemented' });
});

module.exports = router;