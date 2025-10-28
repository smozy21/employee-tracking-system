const ClockRecord = require('../models/ClockRecord');

// In a full implementation, we would track the current active
// clock record for each employee using a persistent store. Here
// we simply create a new record on clock in and expect the client
// to provide the record ID when clocking out.

exports.clockIn = async (req, res) => {
  try {
    const { employee_id, shift_id, latitude, longitude, time } = req.body;
    if (!employee_id || !latitude || !longitude) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const record = await ClockRecord.clockIn({
      employee_id,
      shift_id,
      time: time || new Date(),
      location: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
    });
    return res.status(201).json({ record });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.clockOut = async (req, res) => {
  try {
    const { record_id, latitude, longitude, time } = req.body;
    if (!record_id || !latitude || !longitude) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const record = await ClockRecord.clockOut({
      record_id,
      time: time || new Date(),
      location: { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
    });
    return res.json({ record });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.status = async (req, res) => {
  // Not implemented: stub returns 501
  return res.status(501).json({ message: 'Not implemented' });
};

exports.records = async (req, res) => {
  // Not implemented: stub returns 501
  return res.status(501).json({ message: 'Not implemented' });
};