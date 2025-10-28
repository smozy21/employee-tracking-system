const db = require('../config/database');

class ClockRecord {
  static async clockIn({ employee_id, shift_id, time, location }) {
    const result = await db.query(
      `INSERT INTO clock_records (employee_id, shift_id, clock_in_time, clock_in_location)
       VALUES ($1, $2, $3, ST_SetSRID(ST_MakePoint($4, $5), 4326)) RETURNING *`,
      [employee_id, shift_id, time, location.longitude, location.latitude]
    );
    return result.rows[0];
  }

  static async clockOut({ record_id, time, location }) {
    const result = await db.query(
      `UPDATE clock_records
       SET clock_out_time = $2,
           clock_out_location = ST_SetSRID(ST_MakePoint($3, $4), 4326),
           duration = $2 - clock_in_time
       WHERE id = $1
       RETURNING *`,
      [record_id, time, location.longitude, location.latitude]
    );
    return result.rows[0];
  }
}

module.exports = ClockRecord;