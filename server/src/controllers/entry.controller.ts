
import type { Request, Response } from "express";
import {
  getAllEntries,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry,
} from "../services/entry.service.js";

const getEntryId = (req: Request): string | null => {
  const id = req.params.id;

  if (typeof id !== "string" || !id.trim()) {
    return null;
  }

  return id;
};

const validateEntryData = (
  data: any,
  isUpdate = false
): string | null => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Invalid request body.";
  }
  
  const entryData = data as Record<string, unknown>;

  const allowedFields = [
    "title",
    "artist",
    "album",
    "artwork",
    "mood",
    "date",
    "reflection",
    "collectionIds"
  ];

  for (const field of Object.keys(entryData)) {
    if (!allowedFields.includes(field)) {
      return `Unexpected field: ${field}.`;
    }
  }

  const requiredFields = [
    "title",
    "artist",
    "mood",
    "date",
    "reflection",
  ];

  if (!isUpdate) {
    for (const field of requiredFields) {
      if (!(field in entryData)) {
        return `${field} is required.`;
      }
    }
  }

  const stringFields = [
    "title",
    "artist",
    "album",
    "artwork",
    "mood",
    "reflection",
  ];

  for (const field of stringFields) {
    if (!(field in entryData)) {
      continue;
    }

    if (entryData[field] === null) {
      if (field === "album" || field === "artwork") {
        continue;
      }

      return `${field} cannot be null.`;
    }

    if (typeof entryData[field] !== "string") {
      return `${field} must be a string.`;
    }

    if (
      ["title", "artist", "mood", "reflection"].includes(field) &&
      !entryData[field].trim()
    ) {
      return `${field} cannot be empty.`;
    }
  }

  if ("collectionIds" in entryData) {
    if (
      !Array.isArray(entryData.collectionIds) ||
      !entryData.collectionIds.every(
        (id) => typeof id === "string" && id.trim() !== ""
      )
    ) {
      return "collectionIds must be an array of valid collection IDs.";
    }
  }

  if ("date" in entryData) {
    if (
      typeof entryData.date !== "string" ||
      Number.isNaN(Date.parse(entryData.date))
    ) {
      return "A valid date is required.";
    }
  }

  if (isUpdate && Object.keys(entryData).length === 0) {
    return "At least one field must be provided.";
  }

  return null;
};

const isRecordNotFoundError = (error: unknown): boolean => {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2025"
  );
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
    const id = getEntryId(req);

    if (!id) {
      res.status(400).json({ message: "Invalid journal entry ID." });
      return;
    }

    const entry = await getEntryById(id);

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
    const validationError = validateEntryData(req.body);

    if (validationError) {
      res.status(400).json({ message: validationError });
      return;
    }

    const entry = await createEntry({
      title: req.body.title,
      artist: req.body.artist,
      album: req.body.album,
      artwork: req.body.artwork,
      mood: req.body.mood,
      date: new Date(req.body.date),
      reflection: req.body.reflection,
      collectionIds: req.body.collectionIds,
    });

    res.status(201).json(entry);
    } catch (error) {
    if (isRecordNotFoundError(error)) {
      res.status(400).json({
        message: "One or more collection IDs do not exist.",
      });
      return;
    }

    console.error("Error creating journal entry:", error);
    res.status(500).json({ message: "Failed to create journal entry." });
  }
};

export const editEntry = async (req: Request, res: Response) => {
  try {
    const id = getEntryId(req);

    if (!id) {
      res.status(400).json({ message: "Invalid journal entry ID." });
      return;
    }

    const validationError = validateEntryData(req.body, true);

    if (validationError) {
      res.status(400).json({ message: validationError });
      return;
    }

    const entry = await updateEntry(id, {
      ...(req.body.title !== undefined && {
        title: req.body.title,
      }),
      ...(req.body.artist !== undefined && {
        artist: req.body.artist,
      }),
      ...(req.body.album !== undefined && {
        album: req.body.album,
      }),
      ...(req.body.artwork !== undefined && {
        artwork: req.body.artwork,
      }),
      ...(req.body.mood !== undefined && {
        mood: req.body.mood,
      }),
      ...(req.body.date !== undefined && {
        date: new Date(req.body.date),
      }),
      ...(req.body.reflection !== undefined && {
        reflection: req.body.reflection,
      }),
    });

    res.status(200).json(entry);
  } catch (error) {
    if (isRecordNotFoundError(error)) {
      res.status(404).json({ message: "Journal entry not found." });
      return;
    }

    console.error("Error updating journal entry:", error);
    res.status(500).json({ message: "Failed to update journal entry." });
  }
};

export const removeEntry = async (req: Request, res: Response) => {
  try {
    const id = getEntryId(req);

    if (!id) {
      res.status(400).json({ message: "Invalid journal entry ID." });
      return;
    }

    await deleteEntry(id);

    res.status(200).json({ message: "Journal entry deleted successfully." });
  } catch (error) {
    if (isRecordNotFoundError(error)) {
      res.status(404).json({ message: "Journal entry not found." });
      return;
    }

    console.error("Error deleting journal entry:", error);
    res.status(500).json({ message: "Failed to delete journal entry." });
  }
};

