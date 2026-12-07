import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import entryRoutes from "./routes/entry.routes.js";
import collectionRoutes from "./routes/collection.routes.js";
import spotifyRoutes from "./routes/spotify.routes.js";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL
      ? [process.env.CLIENT_URL, "http://localhost:5173"]
      : "http://localhost:5173",
  })
);

app.use(express.json());

// API Routes
app.use("/api/health", healthRoutes);
app.use("/api/entries", entryRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/spotify", spotifyRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

export default app;
