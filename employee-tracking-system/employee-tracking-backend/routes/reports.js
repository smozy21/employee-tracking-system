const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const auth = require('../middleware/auth');

// Attendance reports
router.get('/attendance', auth, reportController.attendance);

// Individual employee report
router.get('/employee/:id', auth, reportController.employeeReport);

// Export data (e.g. CSV)
router.get('/export', auth, reportController.exportData);

module.exports = router;