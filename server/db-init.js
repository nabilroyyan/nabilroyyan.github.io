import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "./config.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const sql = fs.readFileSync(path.join(currentDir, "schema.sql"), "utf8");

const connection = await mysql.createConnection({
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  multipleStatements: true,
});

await connection.query(sql);
await connection.end();

console.log(`Database "${config.db.database}" berhasil disiapkan.`);
