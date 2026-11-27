import { apiRequest } from "./api";
import type { JournalEntry } from "../types/JournalEntry";

export type CreateEntryData = {
  title: string;
  artist: string;
  album: string | null;
  artwork: string | null;
  mood: string;
  date: string;
  reflection: string;
  collectionIds?: string[];
};

export const getEntries = async (): Promise<JournalEntry[]> => {
  return apiRequest<JournalEntry[]>("/entries");
};

export const createEntry = async (
  entry: CreateEntryData
): Promise<JournalEntry> => {
  return apiRequest<JournalEntry>("/entries", {
    method: "POST",
    body: JSON.stringify(entry),
  });
};

export const updateEntry = async (
  id: string,
  entry: Partial<CreateEntryData>
): Promise<JournalEntry> => {
  return apiRequest<JournalEntry>(`/entries/${id}`, {
    method: "PUT",
    body: JSON.stringify(entry),
  });
};

export const deleteEntry = async (id: string): Promise<void> => {
  await apiRequest<void>(`/entries/${id}`, {
    method: "DELETE",
  });
};
