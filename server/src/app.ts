
import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import prisma from "./config/database.js";
import entryRoutes from "./routes/entry.routes.js";
import collectionRoutes from "./routes/collection.routes.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json());

// API Routes
app.use("/api/health", healthRoutes);
app.use("/api/entries", entryRoutes);
app.use("/api/collections", collectionRoutes);

// Temporary database connection test
app.get("/api/test-db", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "ok",
      message: "Successfully connected to the PostgreSQL database!",
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to connect to the PostgreSQL database.",
    });
  }
});

export default app;
