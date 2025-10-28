const express = require('express');
const router = express.Router();
const shiftController = require('../controllers/shiftController');
const auth = require('../middleware/auth');

// List shifts
router.get('/', auth, shiftController.list);

// Create shift
router.post('/', auth, shiftController.create);

// Update shift
router.put('/:id', auth, shiftController.update);

// Delete shift
router.delete('/:id', auth, shiftController.remove);

// Get shifts for an employee (redundant; accessible via employee route)
router.get('/employee/:id', auth, shiftController.employeeShifts);

module.exports = router;