const Employee = require('../models/Employee');
const Shift = require('../models/Shift');

exports.list = async (req, res) => {
  try {
    const employees = await Employee.findAll();
    return res.json({ employees });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { user_id, manager_id, status } = req.body;
    if (!user_id) {
      return res.status(400).json({ message: 'user_id is required' });
    }
    const employee = await Employee.create({ user_id, manager_id, status });
    return res.status(201).json({ employee });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.get = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    return res.json({ employee });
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

exports.shifts = async (req, res) => {
  try {
    const { id } = req.params;
    const shifts = await Shift.findByEmployee(id);
    return res.json({ shifts });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};