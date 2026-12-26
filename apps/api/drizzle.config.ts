import "./src/env.ts";
import { defineConfig } from "drizzle-kit";


const e = process.env;
const url = `postgres://${e.POSTGRES_APP_USER}:${encodeURIComponent(e.POSTGRES_APP_PASSWORD!)}@${e.POSTGRES_HOST}:${e.POSTGRES_PORT}/${e.POSTGRES_DB}`;

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? url,
  },
});