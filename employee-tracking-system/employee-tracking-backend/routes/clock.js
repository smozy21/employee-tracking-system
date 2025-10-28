const express = require('express');
const router = express.Router();
const clockController = require('../controllers/clockController');
const auth = require('../middleware/auth');

// Clock in
router.post('/in', auth, clockController.clockIn);

// Clock out
router.post('/out', auth, clockController.clockOut);

// Get current clock status
router.get('/status', auth, clockController.status);

// Get clock records for the current user
router.get('/records', auth, clockController.records);

module.exports = router;