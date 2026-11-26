import express from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

const COLUMNS = [
  "title",
  "slug",
  "category",
  "description",
  "long_description",
  "image",
  "demo_link",
  "github_link",
  "year",
  "featured",
  "sort_order",
];

async function withTech(projects) {
  if (projects.length === 0) return projects;

  const ids = projects.map((project) => project.id);
  const [rows] = await pool.query(
    "SELECT project_id, name FROM project_technologies WHERE project_id IN (?) ORDER BY id ASC",
    [ids],
  );

  const techByProject = new Map();
  for (const row of rows) {
    if (!techByProject.has(row.project_id)) {
      techByProject.set(row.project_id, []);
    }
    techByProject.get(row.project_id).push(row.name);
  }

  return projects.map((project) => ({
    ...project,
    tech: techByProject.get(project.id) || [],
  }));
}

function readValues(body) {
  return COLUMNS.map((column) => {
    const value = body[column];
    if (column === "featured") return value ? 1 : 0;
    if (column === "sort_order") {
      return value === "" || value === null || value === undefined
        ? 0
        : Number(value);
    }
    return value ?? "";
  });
}

function readTech(body) {
  return Array.isArray(body.tech)
    ? body.tech.map((item) => String(item).trim()).filter(Boolean)
    : [];
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM projects ORDER BY sort_order ASC, id ASC",
  );
  res.json(await withTech(rows));
});

router.get("/:id", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [
    req.params.id,
  ]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Proyek tidak ditemukan." });
  }
  const [project] = await withTech(rows);
  res.json(project);
});

router.post("/", requireAuth, async (req, res) => {
  const [result] = await pool.query(
    `INSERT INTO projects (${COLUMNS.join(", ")}) VALUES (${COLUMNS.map(
      () => "?",
    ).join(", ")})`,
    readValues(req.body),
  );

  const tech = readTech(req.body);
  if (tech.length > 0) {
    await pool.query("INSERT INTO project_technologies (project_id, name) VALUES ?", [
      tech.map((name) => [result.insertId, name]),
    ]);
  }

  const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [
    result.insertId,
  ]);
  const [project] = await withTech(rows);
  res.status(201).json(project);
});

router.put("/:id", requireAuth, async (req, res) => {
  await pool.query(
    `UPDATE projects SET ${COLUMNS.map((column) => `${column} = ?`).join(
      ", ",
    )} WHERE id = ?`,
    [...readValues(req.body), req.params.id],
  );

  await pool.query("DELETE FROM project_technologies WHERE project_id = ?", [
    req.params.id,
  ]);

  const tech = readTech(req.body);
  if (tech.length > 0) {
    await pool.query("INSERT INTO project_technologies (project_id, name) VALUES ?", [
      tech.map((name) => [req.params.id, name]),
    ]);
  }

  const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [
    req.params.id,
  ]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Proyek tidak ditemukan." });
  }
  const [project] = await withTech(rows);
  res.json(project);
});

router.delete("/:id", requireAuth, async (req, res) => {
  await pool.query("DELETE FROM projects WHERE id = ?", [req.params.id]);
  res.status(204).end();
});

export default router;
