export type JournalEntry = {
  id: number;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  mood: string;
  date: string;
  reflection: string;
  collectionIds?: number[];
};