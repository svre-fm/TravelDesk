import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const healthLogs = pgTable("health_logs", {
  id: serial("id").primaryKey(),
  note: text("note").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});