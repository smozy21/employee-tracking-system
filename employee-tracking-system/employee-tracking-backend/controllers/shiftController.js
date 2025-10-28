const Shift = require('../models/Shift');

exports.list = async (req, res) => {
  // Not implemented: you could list all shifts for admin
  return res.status(501).json({ message: 'Not implemented' });
};

exports.create = async (req, res) => {
  try {
    const { employee_id, start_time, end_time, geofence_id, status } = req.body;
    if (!employee_id || !start_time || !end_time) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const shift = await Shift.create({ employee_id, start_time, end_time, geofence_id, status });
    return res.status(201).json({ shift });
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

exports.employeeShifts = async (req, res) => {
  try {
    const { id } = req.params;
    const shifts = await Shift.findByEmployee(id);
    return res.json({ shifts });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};