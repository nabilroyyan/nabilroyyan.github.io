import express from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

const COLUMNS = [
  "full_name",
  "role_title",
  "headline",
  "bio",
  "about_text",
  "hero_image",
  "cv_file",
  "quote",
  "quote_author",
  "stat_years",
  "stat_projects",
  "stat_clients",
  "email",
  "phone",
  "location",
];

router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM profile WHERE id = 1");
  res.json(rows[0] || null);
});

router.put("/", requireAuth, async (req, res) => {
  const values = COLUMNS.map((column) => req.body[column] ?? "");

  const [existing] = await pool.query("SELECT id FROM profile WHERE id = 1");

  if (existing.length === 0) {
    await pool.query(
      `INSERT INTO profile (id, ${COLUMNS.join(", ")}) VALUES (1, ${COLUMNS.map(
        () => "?",
      ).join(", ")})`,
      values,
    );
  } else {
    await pool.query(
      `UPDATE profile SET ${COLUMNS.map((column) => `${column} = ?`).join(
        ", ",
      )} WHERE id = 1`,
      values,
    );
  }

  const [rows] = await pool.query("SELECT * FROM profile WHERE id = 1");
  res.json(rows[0]);
});

export default router;
