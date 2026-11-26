import express from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ error: "Nama, email, dan pesan wajib diisi." });
  }

  const [result] = await pool.query(
    "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
    [name, email, subject || "", message],
  );

  res
    .status(201)
    .json({ id: result.insertId, message: "Pesan berhasil dikirim." });
});

router.get("/", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM messages ORDER BY created_at DESC, id DESC",
  );
  res.json(rows);
});

router.patch("/:id/read", requireAuth, async (req, res) => {
  await pool.query("UPDATE messages SET is_read = 1 WHERE id = ?", [
    req.params.id,
  ]);
  res.json({ ok: true });
});

router.delete("/:id", requireAuth, async (req, res) => {
  await pool.query("DELETE FROM messages WHERE id = ?", [req.params.id]);
  res.status(204).end();
});

export default router;
