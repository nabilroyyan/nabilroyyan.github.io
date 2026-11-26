import express from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

export function createCrudRouter({
  table,
  columns,
  orderBy = "sort_order ASC, id ASC",
  numericColumns = ["sort_order"],
}) {
  const router = express.Router();
  const columnList = columns.join(", ");
  const placeholders = columns.map(() => "?").join(", ");
  const assignments = columns.map((column) => `${column} = ?`).join(", ");

  const readValues = (body) =>
    columns.map((column) => {
      const value = body[column];
      if (numericColumns.includes(column)) {
        return value === "" || value === null || value === undefined
          ? 0
          : Number(value);
      }
      return value ?? "";
    });

  router.get("/", async (req, res) => {
    const [rows] = await pool.query(`SELECT * FROM ${table} ORDER BY ${orderBy}`);
    res.json(rows);
  });

  router.get("/:id", async (req, res) => {
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id = ?`, [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Data tidak ditemukan." });
    }
    res.json(rows[0]);
  });

  router.post("/", requireAuth, async (req, res) => {
    const [result] = await pool.query(
      `INSERT INTO ${table} (${columnList}) VALUES (${placeholders})`,
      readValues(req.body),
    );
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id = ?`, [
      result.insertId,
    ]);
    res.status(201).json(rows[0]);
  });

  router.put("/:id", requireAuth, async (req, res) => {
    await pool.query(`UPDATE ${table} SET ${assignments} WHERE id = ?`, [
      ...readValues(req.body),
      req.params.id,
    ]);
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id = ?`, [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Data tidak ditemukan." });
    }
    res.json(rows[0]);
  });

  router.delete("/:id", requireAuth, async (req, res) => {
    await pool.query(`DELETE FROM ${table} WHERE id = ?`, [req.params.id]);
    res.status(204).end();
  });

  return router;
}
