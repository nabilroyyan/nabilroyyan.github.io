import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";
import { config } from "../config.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: "Username dan password wajib diisi." });
  }

  const [rows] = await pool.query("SELECT * FROM admins WHERE username = ?", [
    username,
  ]);
  const admin = rows[0];
  const isValid = admin && (await bcrypt.compare(password, admin.password_hash));

  if (!isValid) {
    return res.status(401).json({ error: "Username atau password salah." });
  }

  const token = jwt.sign(
    { id: admin.id, username: admin.username },
    config.jwtSecret,
    { expiresIn: "7d" },
  );

  res.json({ token, username: admin.username });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ username: req.user.username });
});

export default router;
