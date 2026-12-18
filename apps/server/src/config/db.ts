import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../db/schema/index.js";
import { env } from "./env.js";
import { logger } from "./logger.js";

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
  ssl: { rejectUnauthorized: true },
});

pool.on("error", (err) => {
  logger.error({ err }, "Unexpected PostgreSQL pool error");
});

export const db = drizzle({ client: pool, schema });

export async function connectDB(): Promise<void> {
  try {
    await pool.query("SELECT 1");
    logger.info("Connected to PostgreSQL (Neon) via TCP pool");
  } catch (error) {
    logger.error({ err: error }, "Failed to connect to PostgreSQL");
    throw error;
  }
}

export async function disconnectDB(): Promise<void> {
  await pool.end();
  logger.info("Disconnected PostgreSQL TCP pool");
}