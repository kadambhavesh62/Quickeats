import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const {
  DB_HOST = "localhost",
  DB_PORT = 3306,
  DB_USER = "root",
  DB_PASSWORD = "",
  DB_NAME = "route_master_chef",
} = process.env;

export const pool = mysql.createPool({
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function initDb() {
  const connection = await pool.getConnection();
  try {
    // Ensure database exists (when user created it manually, this is a no-op)
    await connection.query(
      `CREATE TABLE IF NOT EXISTS delivery_partners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(20) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        vehicle_type VARCHAR(50),
        status ENUM('active','inactive') NOT NULL DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB`
    );

    await connection.query(
      `CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(100) NOT NULL,
        pickup_address VARCHAR(255) NOT NULL,
        dropoff_address VARCHAR(255) NOT NULL,
        status ENUM('pending','assigned','picked_up','delivered','cancelled') NOT NULL DEFAULT 'pending',
        order_amount DECIMAL(10,2) DEFAULT 0.00,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB`
    );

    // Add order_amount column if it doesn't exist (for existing tables)
    try {
      await connection.query(
        `ALTER TABLE orders ADD COLUMN order_amount DECIMAL(10,2) DEFAULT 0.00`
      );
    } catch (err) {
      // Column already exists, ignore error
      if (!err.message?.includes("Duplicate column name")) {
        console.warn("Note: order_amount column may already exist");
      }
    }

    await connection.query(
      `CREATE TABLE IF NOT EXISTS order_assignments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        partner_id INT NOT NULL,
        status ENUM('assigned','accepted','rejected','completed') NOT NULL DEFAULT 'assigned',
        delivery_fee DECIMAL(10,2) DEFAULT 0.00,
        incentive DECIMAL(10,2) DEFAULT 0.00,
        assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP NULL,
        CONSTRAINT fk_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        CONSTRAINT fk_partner FOREIGN KEY (partner_id) REFERENCES delivery_partners(id) ON DELETE CASCADE
      ) ENGINE=InnoDB`
    );

    // Add delivery_fee and incentive columns if they don't exist (for existing tables)
    try {
      await connection.query(
        `ALTER TABLE order_assignments ADD COLUMN delivery_fee DECIMAL(10,2) DEFAULT 0.00`
      );
    } catch (err) {
      if (!err.message?.includes("Duplicate column name")) {
        console.warn("Note: delivery_fee column may already exist");
      }
    }

    try {
      await connection.query(
        `ALTER TABLE order_assignments ADD COLUMN incentive DECIMAL(10,2) DEFAULT 0.00`
      );
    } catch (err) {
      if (!err.message?.includes("Duplicate column name")) {
        console.warn("Note: incentive column may already exist");
      }
    }
  } finally {
    connection.release();
  }
}


