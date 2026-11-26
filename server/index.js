import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "./config.js";
import { pool } from "./db.js";

import authRouter from "./routes/auth.js";
import profileRouter from "./routes/profile.js";
import projectsRouter from "./routes/projects.js";
import messagesRouter from "./routes/messages.js";
import uploadRouter from "./routes/upload.js";
import { createCrudRouter } from "./routes/crud.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(path.join(currentDir, "uploads")));

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", database: "disconnected", detail: error.message });
  }
});

app.use("/api/auth", authRouter);
app.use("/api/profile", profileRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/messages", messagesRouter);
app.use("/api/upload", uploadRouter);

app.use(
  "/api/tools",
  createCrudRouter({
    table: "tools",
    columns: ["name", "category", "description", "image", "sort_order"],
  }),
);
app.use(
  "/api/project-categories",
  createCrudRouter({
    table: "project_categories",
    columns: ["name", "sort_order"],
  }),
);
app.use(
  "/api/socials",
  createCrudRouter({
    table: "socials",
    columns: ["platform", "url", "icon", "sort_order"],
  }),
);
app.use(
  "/api/experiences",
  createCrudRouter({
    table: "experiences",
    columns: [
      "title",
      "organization",
      "start_year",
      "end_year",
      "description",
      "sort_order",
    ],
  }),
);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Endpoint tidak ditemukan." });
});

const distDir = path.join(currentDir, "..", "dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res) => res.sendFile(path.join(distDir, "index.html")));
}

app.use((err, req, res, _next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Terjadi kesalahan pada server." });
});

app.listen(config.port, () => {
  console.log(`Server berjalan di http://localhost:${config.port}`);
});
