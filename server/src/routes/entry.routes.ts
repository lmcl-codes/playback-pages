import { Router } from "express";
import {
  fetchEntries,
  fetchEntryById,
  addEntry,
  editEntry,
  removeEntry,
} from "../controllers/entry.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", authenticateToken, fetchEntries);
router.get("/:id", authenticateToken, fetchEntryById);
router.post("/", authenticateToken, addEntry);
router.put("/:id", authenticateToken, editEntry);
router.delete("/:id", authenticateToken, removeEntry);

export default router;
