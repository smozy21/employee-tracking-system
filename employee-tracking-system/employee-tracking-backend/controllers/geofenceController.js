const Geofence = require('../models/Geofence');
const db = require('../config/database');

exports.list = async (req, res) => {
  try {
    const geofences = await Geofence.findAll();
    return res.json({ geofences });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, center_latitude, center_longitude, radius, settings } = req.body;
    if (!name || !center_latitude || !center_longitude || !radius) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const geofence = await Geofence.create({
      name,
      center_point: { latitude: parseFloat(center_latitude), longitude: parseFloat(center_longitude) },
      radius: parseInt(radius, 10),
      settings,
      created_by: req.user.id,
    });
    return res.status(201).json({ geofence });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  // Not implemented: stub returns 501
  return res.status(501).json({ message: 'Not implemented' });
};

exports.remove = async (req, res) => {
  // Not implemented: stub returns 501
  return res.status(501).json({ message: 'Not implemented' });
};

exports.checkLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;
    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'latitude and longitude required' });
    }
    // Query to find geofences that contain this point
    const result = await db.query(
      `SELECT id, name, radius,
              ST_Distance(center_point, ST_SetSRID(ST_MakePoint($1, $2), 4326)) AS distance
       FROM geofences
       WHERE ST_DWithin(center_point, ST_SetSRID(ST_MakePoint($1, $2), 4326), radius)`,
      [longitude, latitude]
    );
    const geofences = result.rows;
    return res.json({ geofences });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};