
import { apiRequest } from "./api";
import type { Collection } from "../types/Collection";

export type CreateCollectionData = {
  name: string;
  description?: string | null;
  entryIds?: string[];
};

export type UpdateCollectionData = Partial<CreateCollectionData>;

export const getCollections = async (): Promise<Collection[]> => {
  return apiRequest<Collection[]>("/collections");
};

export const createCollection = async (
  collection: CreateCollectionData
): Promise<Collection> => {
  return apiRequest<Collection>("/collections", {
    method: "POST",
    body: JSON.stringify(collection),
  });
};

export const updateCollection = async (
  id: string,
  collection: UpdateCollectionData
): Promise<Collection> => {
  return apiRequest<Collection>(`/collections/${id}`, {
    method: "PUT",
    body: JSON.stringify(collection),
  });
};

export const deleteCollection = async (id: string): Promise<void> => {
  await apiRequest<void>(`/collections/${id}`, {
    method: "DELETE",
  });
};
