import prisma from "../config/database.js";

export const getAllEntries = async (userId: string) => {
  return prisma.journalEntry.findMany({
    where: {
      userId,
    },
    include: {
      collections: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getEntryById = async (
  id: string,
  userId: string
) => {
  return prisma.journalEntry.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      collections: true,
    },
  });
};

export const createEntry = async (
  userId: string,
  data: {
    title: string;
    artist: string;
    album?: string | null;
    artwork?: string | null;
    mood: string;
    date: Date;
    reflection: string;
    collectionIds?: string[];
  }
) => {
  const { collectionIds, ...entryData } = data;

  return prisma.journalEntry.create({
    data: {
      ...entryData,
      userId,
      ...(collectionIds?.length && {
        collections: {
          connect: collectionIds.map((id) => ({
            id,
            userId,
          })),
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
  userId: string,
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
  const result = await prisma.journalEntry.updateMany({
    where: {
      id,
      userId,
    },
    data,
  });

  if (result.count === 0) {
    throw new Error("RECORD_NOT_FOUND");
  }

  return prisma.journalEntry.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      collections: true,
    },
  });
};

export const deleteEntry = async (
  id: string,
  userId: string
) => {
  const result = await prisma.journalEntry.deleteMany({
    where: {
      id,
      userId,
    },
  });

  if (result.count === 0) {
    throw new Error("RECORD_NOT_FOUND");
  }
};