export type EntryCollection = {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type JournalEntry = {
  id: string;
  title: string;
  artist: string;
  album: string | null;
  artwork: string | null;
  mood: string;
  date: string;
  reflection: string;
  createdAt: string;
  updatedAt: string;
  collections?: EntryCollection[];
  collectionIds?: string[];
};
