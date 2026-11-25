
import { Router } from "express";
import {
  fetchEntries,
  fetchEntryById,
  addEntry,
  editEntry,
  removeEntry,
} from "../controllers/entry.controller.js";

const router = Router();

router.get("/", fetchEntries);
router.get("/:id", fetchEntryById);
router.post("/", addEntry);
router.put("/:id", editEntry);
router.delete("/:id", removeEntry);

export default router;
