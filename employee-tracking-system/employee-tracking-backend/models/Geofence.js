const db = require('../config/database');

class Geofence {
  static async create({ name, center_point, radius, settings, created_by }) {
    const result = await db.query(
      `INSERT INTO geofences (name, center_point, radius, settings, created_by)
       VALUES ($1, ST_SetSRID(ST_MakePoint($2, $3), 4326), $4, $5::jsonb, $6)
       RETURNING *`,
      [name, center_point.longitude, center_point.latitude, radius, JSON.stringify(settings || {}), created_by]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await db.query('SELECT id, name, radius, ST_AsText(center_point) AS center_point, settings FROM geofences');
    return result.rows;
  }
}

module.exports = Geofence;