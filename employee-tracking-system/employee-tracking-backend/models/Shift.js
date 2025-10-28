const db = require('../config/database');

class Shift {
  static async create({ employee_id, start_time, end_time, geofence_id, status }) {
    const result = await db.query(
      `INSERT INTO shifts (employee_id, start_time, end_time, geofence_id, status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [employee_id, start_time, end_time, geofence_id, status || 'scheduled']
    );
    return result.rows[0];
  }

  static async findByEmployee(employee_id) {
    const result = await db.query(
      'SELECT * FROM shifts WHERE employee_id = $1 ORDER BY start_time ASC',
      [employee_id]
    );
    return result.rows;
  }
}

module.exports = Shift;