
import prisma from "../config/database.js";

export const getAllEntries = async () => {
  return prisma.journalEntry.findMany({
    include: {
      collections: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getEntryById = async (id: string) => {
  return prisma.journalEntry.findUnique({
    where: { id },
    include: {
      collections: true,
    },
  });
};


export const createEntry = async (data: {
  title: string;
  artist: string;
  album?: string | null;
  artwork?: string | null;
  mood: string;
  date: Date;
  reflection: string;
  collectionIds?: string[];
}) => {
  const { collectionIds, ...entryData } = data;

  return prisma.journalEntry.create({
    data: {
      ...entryData,
      ...(collectionIds?.length && {
        collections: {
          connect: collectionIds.map((id) => ({ id })),
        },
      }),
    },
    include: {
      collections: true,
    },
  });
};

export const updateEntry = async (
  id: string,
  data: {
    title?: string;
    artist?: string;
    album?: string | null;
    artwork?: string | null;
    mood?: string;
    date?: Date;
    reflection?: string;
  }
) => {
  return prisma.journalEntry.update({
    where: { id },
    data,
    include: {
      collections: true,
    },
  });
};

export const deleteEntry = async (id: string) => {
  return prisma.journalEntry.delete({
    where: { id },
  });
};

