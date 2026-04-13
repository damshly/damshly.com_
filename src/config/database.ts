import { Pool } from "pg";
import dotenv from "dotenv";
import { readFileSync, readdirSync } from "fs";
import { join } from "path";

dotenv.config();

export const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 5432,
});

export const initDatabase = async () => {
  const sqlFiles = ["users.sql", "posts.sql" , "follow.sql"]; // Order them by priority
  const client = await pool.connect();

  try {
    await client.query("BEGIN"); // Start the transaction
    console.log("⏳ Database synchronization started...");

    for (const file of sqlFiles) {
      const sql = readFileSync(join(__dirname, "../../sql", file), "utf-8");
      await client.query(sql);
    }

    await client.query("COMMIT"); // Commit the changes
    console.log("✅ Database is ready.");
  } catch (error) {
    await client.query("ROLLBACK"); // Rollback everything in case of error
    console.error("❌ Database init failed:", error);
    process.exit(1); 
  } finally {
    client.release();
  }
};;

export default pool;
