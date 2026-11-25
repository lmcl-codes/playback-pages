
import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";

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

export default app;
