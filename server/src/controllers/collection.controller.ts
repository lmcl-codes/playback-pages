import type { Request, Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import {
  getAllCollections,
  getCollectionById,
  createCollection,
  updateCollection,
  deleteCollection,
} from "../services/collection.service.js";

const validateCollectionData = (
  data: any,
  isUpdate = false
): string | null => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Invalid request body.";
  }
  const collectionData = data as Record<string, unknown>;
  const allowedFields = ["name", "description", "entryIds"];

  for (const field of Object.keys(collectionData)) {
    if (!allowedFields.includes(field)) {
      return `Unexpected field: ${field}.`;
    }
  }

  if (!isUpdate && !("name" in collectionData)) {
    return "name is required.";
  }

  if ("name" in collectionData) {
    if (typeof collectionData.name !== "string") {
      return "name must be a string.";
    }

    if (!collectionData.name.trim()) {
      return "name cannot be empty.";
    }
  }

  if ("description" in collectionData) {
    if (collectionData.description !== null && typeof collectionData.description !== "string") {
      return "description must be a string or null.";
    }
  }

  if ("entryIds" in collectionData) {
    if (
      !Array.isArray(collectionData.entryIds) ||
      !collectionData.entryIds.every(
        (id: unknown) => typeof id === "string" && id.trim().length > 0
      )
    ) {
      return "entryIds must be an array of non-empty strings.";
    }
  }

  if (isUpdate && Object.keys(collectionData).length === 0) {
    return "At least one field must be provided.";
  }

  return null;
};

const isRecordNotFoundError = (error: unknown): boolean => {
  return (
    typeof error === "object" &&
    error !== null &&
    (
      ("code" in error && error.code === "P2025") ||
      ("message" in error && error.message === "RECORD_NOT_FOUND")
    )
  );
};

// Get all collections
export const fetchCollections = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const collections = await getAllCollections(req.userId!);

    res.status(200).json(collections);
  } catch (error) {
    console.error("Error fetching collections:", error);
    res.status(500).json({ message: "Failed to fetch collections." });
  }
};

// Get a collection by ID
export const fetchCollectionById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
      res.status(400).json({ message: "Invalid collection ID." });
      return;
    }

    const collection = await getCollectionById(id, req.userId!);

    if (!collection) {
      res.status(404).json({ message: "Collection not found." });
      return;
    }

    res.status(200).json(collection);
  } catch (error) {
    console.error("Error fetching collection:", error);
    res.status(500).json({ message: "Failed to fetch collection." });
  }
};

 // Create a new collection
export const addCollection = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const validationError = validateCollectionData(req.body);

    if (validationError) {
      res.status(400).json({ message: validationError });
      return;
    }

    const collection = await createCollection(req.userId!, {
      name: req.body.name,
      description: req.body.description,
      entryIds: req.body.entryIds,
    });

    res.status(201).json(collection);
  } catch (error) {
    if (isRecordNotFoundError(error)) {
        res.status(400).json({
        message: "One or more journal entry IDs do not exist.",
        });
        return;
    }

    console.error("Error creating collection:", error);
    res.status(500).json({ message: "Failed to create collection." });
    }
};

 // Update an existing collection
export const editCollection = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
      res.status(400).json({ message: "Invalid collection ID." });
      return;
    }

    const validationError = validateCollectionData(req.body, true);

    if (validationError) {
      res.status(400).json({ message: validationError });
      return;
    }

    const collection = await updateCollection(id, req.userId!, {
      ...(req.body.name !== undefined && {
        name: req.body.name,
      }),
      ...(req.body.description !== undefined && {
        description: req.body.description,
      }),
      ...(req.body.entryIds !== undefined && {
        entryIds: req.body.entryIds,
      }),
    });

    res.status(200).json(collection);
  } catch (error) {
  if (isRecordNotFoundError(error)) {
    const id = req.params.id;

    if (typeof id === "string") {
      const existingCollection = await getCollectionById(id, req.userId!);

      if (existingCollection) {
        res.status(400).json({
          message: "One or more journal entry IDs do not exist.",
        });
        return;
      }
    }

    res.status(404).json({ message: "Collection not found." });
    return;
  }

  console.error("Error updating collection:", error);
  res.status(500).json({ message: "Failed to update collection." });
}
};

 // Delete a collection
export const removeCollection = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
      res.status(400).json({ message: "Invalid collection ID." });
      return;
    }

    await deleteCollection(id, req.userId!);

    res.status(200).json({
      message: "Collection deleted successfully.",
    });
  } catch (error) {
    if (isRecordNotFoundError(error)) {
        res.status(404).json({ message: "Collection not found." });
        return;
    }

    console.error("Error deleting collection:", error);
    res.status(500).json({ message: "Failed to delete collection." });
    }
};
