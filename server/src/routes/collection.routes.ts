
import { Router } from "express";

import {
  fetchCollections,
  fetchCollectionById,
  addCollection,
  editCollection,
  removeCollection,
} from "../controllers/collection.controller.js";

const router = Router();

// GET all collections
router.get("/", fetchCollections);

// GET a collection by ID
router.get("/:id", fetchCollectionById);

// POST a new collection
router.post("/", addCollection);

// PUT an existing collection
router.put("/:id", editCollection);

// DELETE a collection
router.delete("/:id", removeCollection);

export default router;
