import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  fetchCollections,
  fetchCollectionById,
  addCollection,
  editCollection,
  removeCollection,
} from "../controllers/collection.controller.js";

const router = Router();

// GET all collections
router.get("/", authenticateToken, fetchCollections);

// GET a collection by ID
router.get("/:id", authenticateToken, fetchCollectionById);

// POST a new collection
router.post("/", authenticateToken, addCollection);

// PUT an existing collection
router.put("/:id", authenticateToken, editCollection);

// DELETE a collection
router.delete("/:id", authenticateToken, removeCollection);

export default router;
