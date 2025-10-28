const db = require('../config/database');

class Employee {
  static async create({ user_id, manager_id, status }) {
    const result = await db.query(
      `INSERT INTO employees (user_id, manager_id, status)
       VALUES ($1, $2, $3) RETURNING *`,
      [user_id, manager_id, status]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await db.query('SELECT * FROM employees');
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query('SELECT * FROM employees WHERE id = $1', [id]);
    return result.rows[0];
  }
}

module.exports = Employee;