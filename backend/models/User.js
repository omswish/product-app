import pool from '../config/database.js';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const DB_TABLE = process.env.DB_TABLE || 'users_team4';

class User {
  constructor(data) {
    this.id = data.id;
    this.username = data.username;
    this.email = data.email;
    this.password = data.password;
    this.created_at = data.created_at;
  }

  // Static method to create a new user
  static async create(username, email, password) {
    try {
      const hashedPassword = await bcryptjs.hash(password, 10);
      const query = `INSERT INTO ${DB_TABLE} (username, email, password) VALUES ($1, $2, $3) RETURNING *`;
      const result = await pool.query(query, [username, email, hashedPassword]);
      return new User(result.rows[0]);
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  // Static method to find user by email
  static async findByEmail(email) {
    try {
      const query = `SELECT * FROM ${DB_TABLE} WHERE email = $1`;
      const result = await pool.query(query, [email]);
      if (result.rows.length > 0) {
        return new User(result.rows[0]);
      }
      return null;
    } catch (error) {
      throw new Error(`Error finding user: ${error.message}`);
    }
  }

  // Static method to find user by ID
  static async findById(id) {
    try {
      const query = `SELECT * FROM ${DB_TABLE} WHERE id = $1`;
      const result = await pool.query(query, [id]);
      if (result.rows.length > 0) {
        return new User(result.rows[0]);
      }
      return null;
    } catch (error) {
      throw new Error(`Error finding user: ${error.message}`);
    }
  }

  // Instance method to verify password
  async verifyPassword(password) {
    try {
      return await bcryptjs.compare(password, this.password);
    } catch (error) {
      throw new Error(`Error verifying password: ${error.message}`);
    }
  }

  // Instance method to return JWT payload (model structure)
  toJWTPayload() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      type: 'user',
      iat: Math.floor(Date.now() / 1000),
    };
  }

  // Instance method to return user object (without password)
  toJSON() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      created_at: this.created_at,
    };
  }
}

export default User;
