
import type { Request, Response } from "express";
import {
  getAllEntries,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry,
} from "../services/entry.service.js";

const getEntryId = (req: Request): string => {
  const id = getEntryId(req);

  if (typeof id !== "string") {
    throw new Error("Invalid journal entry ID.");
  }

  return id;
};

export const fetchEntries = async (_req: Request, res: Response) => {
  try {
    const entries = await getAllEntries();
    res.status(200).json(entries);
  } catch (error) {
    console.error("Error fetching entries:", error);
    res.status(500).json({ message: "Failed to fetch journal entries." });
  }
};

export const fetchEntryById = async (req: Request, res: Response) => {
  try {
    const entry = await getEntryById(getEntryId(req));

    if (!entry) {
      res.status(404).json({ message: "Journal entry not found." });
      return;
    }

    res.status(200).json(entry);
  } catch (error) {
    console.error("Error fetching journal entry:", error);
    res.status(500).json({ message: "Failed to fetch journal entry." });
  }
};

export const addEntry = async (req: Request, res: Response) => {
  try {
    const entry = await createEntry(req.body);
    res.status(201).json(entry);
  } catch (error) {
    console.error("Error creating journal entry:", error);
    res.status(500).json({ message: "Failed to create journal entry." });
  }
};

export const editEntry = async (req: Request, res: Response) => {
  try {
    const entry = await updateEntry(getEntryId(req), req.body);
    res.status(200).json(entry);
  } catch (error) {
    console.error("Error updating journal entry:", error);
    res.status(500).json({ message: "Failed to update journal entry." });
  }
};

export const removeEntry = async (req: Request, res: Response) => {
  try {
    await deleteEntry(getEntryId(req));
    res.status(200).json({ message: "Journal entry deleted successfully." });
  } catch (error) {
    console.error("Error deleting journal entry:", error);
    res.status(500).json({ message: "Failed to delete journal entry." });
  }
};
