
import type { Request, Response } from "express";

import {
  getAllCollections,
  getCollectionById,
  createCollection,
  updateCollection,
  deleteCollection,
} from "../services/collection.service.js";

// Get all collections
export const fetchCollections = async (_req: Request, res: Response) => {
  try {
    const collections = await getAllCollections();

    res.status(200).json(collections);
  } catch (error) {
    console.error("Error fetching collections:", error);
    res.status(500).json({ message: "Failed to fetch collections." });
  }
};

// Get a collection by ID
export const fetchCollectionById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({ message: "Invalid collection ID." });
      return;
    }

    const collection = await getCollectionById(id);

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
export const addCollection = async (req: Request, res: Response) => {
  try {
    const collection = await createCollection(req.body);

    res.status(201).json(collection);
  } catch (error) {
    console.error("Error creating collection:", error);
    res.status(500).json({ message: "Failed to create collection." });
  }
};

 // Update an existing collection
export const editCollection = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({ message: "Invalid collection ID." });
      return;
    }

    const collection = await updateCollection(id, req.body);

    res.status(200).json(collection);
  } catch (error) {
    console.error("Error updating collection:", error);
    res.status(500).json({ message: "Failed to update collection." });
  }
};

 // Delete a collection
export const removeCollection = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      res.status(400).json({ message: "Invalid collection ID." });
      return;
    }

    await deleteCollection(id);

    res.status(200).json({
      message: "Collection deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting collection:", error);
    res.status(500).json({ message: "Failed to delete collection." });
  }
};
