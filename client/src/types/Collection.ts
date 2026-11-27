import type { JournalEntry } from "./JournalEntry";

export type Collection = {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  entries?: JournalEntry[];
};
