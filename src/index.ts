import './tracing'; 

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import pool from "./config/database"; 
import routes from "./routes/index.routes";
import cookieParser from "cookie-parser";
import { initDatabase } from "./config/database";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(helmet());
// app.use((req, res, next) => {
//   console.log(`[${req.method}] ${req.originalUrl}`);
//   next();
// });

// setupSwagger(app);


app.use("/api", routes);
const startServer = async () => {
  try {
    // 1. Ensure tables are set up first
    await initDatabase();

    // 2. Test the connection (optional, as initDatabase already did this)
    const res = await pool.query("SELECT NOW()");
    console.log("✅ Database Connected at:", res.rows[0].now);

    // 3. Start the server once everything is ready
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
