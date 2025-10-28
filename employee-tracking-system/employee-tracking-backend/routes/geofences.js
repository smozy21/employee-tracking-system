const express = require('express');
const router = express.Router();
const geofenceController = require('../controllers/geofenceController');
const auth = require('../middleware/auth');

// List all geofences
router.get('/', auth, geofenceController.list);

// Create a geofence
router.post('/', auth, geofenceController.create);

// Update a geofence
router.put('/:id', auth, geofenceController.update);

// Delete a geofence
router.delete('/:id', auth, geofenceController.remove);

// Check if a location is inside any geofence
router.post('/check-location', auth, geofenceController.checkLocation);

module.exports = router;