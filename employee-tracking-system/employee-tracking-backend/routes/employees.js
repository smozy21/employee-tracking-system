const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const auth = require('../middleware/auth');

// Get list of all employees
router.get('/', auth, employeeController.list);

// Create a new employee
router.post('/', auth, employeeController.create);

// Get a single employee by ID
router.get('/:id', auth, employeeController.get);

// Update an employee
router.put('/:id', auth, employeeController.update);

// Delete an employee
router.delete('/:id', auth, employeeController.remove);

// Retrieve shifts for an employee
router.get('/:id/shifts', auth, employeeController.shifts);

module.exports = router;