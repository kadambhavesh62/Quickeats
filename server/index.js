import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { pool, initDb } from "./db.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:8080"],
    credentials: false,
  })
);
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// Register delivery partner
app.post("/api/partners/register", async (req, res) => {
  const { name, email, phone, password, vehicle_type } = req.body || {};

  if (!name || !email || !phone || !password) {
    return res
      .status(400)
      .json({ message: "name, email, phone, and password are required" });
  }

  try {
    const [existing] = await pool.query(
      "SELECT id FROM delivery_partners WHERE email = ?",
      [email]
    );

    if (Array.isArray(existing) && existing.length > 0) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO delivery_partners (name, email, phone, password_hash, vehicle_type) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone, passwordHash, vehicle_type || null]
    );

    return res.status(201).json({
      id: result.insertId,
      name,
      email,
      phone,
      vehicle_type: vehicle_type || null,
    });
  } catch (err) {
    console.error("Error registering partner:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// Basic endpoints for orders and assignments (can be extended later)
app.post("/api/orders", async (req, res) => {
  const { customer_name, pickup_address, dropoff_address } = req.body || {};

  if (!customer_name || !pickup_address || !dropoff_address) {
    return res.status(400).json({
      message: "customer_name, pickup_address, and dropoff_address are required",
    });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO orders (customer_name, pickup_address, dropoff_address) VALUES (?, ?, ?)",
      [customer_name, pickup_address, dropoff_address]
    );

    return res.status(201).json({
      id: result.insertId,
      customer_name,
      pickup_address,
      dropoff_address,
      status: "pending",
    });
  } catch (err) {
    console.error("Error creating order:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/api/order-assignments", async (req, res) => {
  const { order_id, partner_id, delivery_fee, incentive } = req.body || {};

  if (!order_id || !partner_id) {
    return res
      .status(400)
      .json({ message: "order_id and partner_id are required" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO order_assignments (order_id, partner_id, delivery_fee, incentive) VALUES (?, ?, ?, ?)",
      [order_id, partner_id, delivery_fee || 0, incentive || 0]
    );

    // Also set order status to 'assigned'
    await pool.query("UPDATE orders SET status = 'assigned' WHERE id = ?", [
      order_id,
    ]);

    return res.status(201).json({
      id: result.insertId,
      order_id,
      partner_id,
      status: "assigned",
    });
  } catch (err) {
    console.error("Error creating assignment:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// Get partner earnings (daily earnings, completed orders count, incentives)
app.get("/api/partners/:partnerId/earnings", async (req, res) => {
  const { partnerId } = req.params;
  const { date } = req.query; // Optional: YYYY-MM-DD format, defaults to today

  try {
    const targetDate = date || new Date().toISOString().split("T")[0];
    const startOfDay = `${targetDate} 00:00:00`;
    const endOfDay = `${targetDate} 23:59:59`;

    // Get completed orders for today with earnings
    const [earningsData] = await pool.query(
      `SELECT 
        COALESCE(SUM(oa.delivery_fee), 0) as total_earnings,
        COALESCE(SUM(oa.incentive), 0) as total_incentives,
        COUNT(CASE WHEN oa.status = 'completed' THEN 1 END) as completed_orders_count
      FROM order_assignments oa
      WHERE oa.partner_id = ? 
        AND oa.status = 'completed'
        AND DATE(oa.completed_at) = ?`,
      [partnerId, targetDate]
    );

    const data = earningsData[0] || {
      total_earnings: 0,
      total_incentives: 0,
      completed_orders_count: 0,
    };

    return res.json({
      date: targetDate,
      total_earnings: parseFloat(data.total_earnings || 0),
      total_incentives: parseFloat(data.total_incentives || 0),
      completed_orders_count: parseInt(data.completed_orders_count || 0),
    });
  } catch (err) {
    console.error("Error fetching earnings:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

const PORT = process.env.PORT || 4000;

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
  });


