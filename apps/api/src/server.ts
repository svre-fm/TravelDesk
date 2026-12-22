import "./env.js";
import cors from "cors";
import express from "express";
import { sql } from "drizzle-orm";
import { db, pool } from "./db/index.js";

const app = express();
const port = Number(process.env.API_PORT ?? 4000);

app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await db.execute(sql`SELECT 1`);
    res.status(200).json({ status: "ok", db: "connected" });
  } catch (err) {
    res.status(500).json({ status: "error", db: "disconnected", detail: String(err) });
  }
});

const server = app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});

process.on("SIGINT", async () => {
  server.close();
  await pool.end();
  process.exit(0);
});