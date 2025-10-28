const db = require('../config/database');

class User {
  static async findByEmail(email) {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  }

  static async create({ email, password_hash, role, name, phone, language_preference }) {
    const result = await db.query(
      `INSERT INTO users (email, password_hash, role, name, phone, language_preference)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [email, password_hash, role, name, phone, language_preference]
    );
    return result.rows[0];
  }
}

module.exports = User;