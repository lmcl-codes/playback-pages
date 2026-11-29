import prisma from "../config/database.js";

export const getAllCollections = async (userId: string) => {
  return prisma.collection.findMany({
    where: {
      userId,
    },
    include: {
      entries: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getCollectionById = async (
  id: string,
  userId: string
) => {
  return prisma.collection.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      entries: true,
    },
  });
};

export const createCollection = async (
  userId: string,
  data: {
    name: string;
    description?: string | null;
    entryIds?: string[];
  }
) => {
  const { entryIds, ...collectionData } = data;

  return prisma.collection.create({
    data: {
      ...collectionData,
      userId,
      ...(entryIds && entryIds.length > 0
        ? {
            entries: {
              connect: entryIds.map((id) => ({
                id,
                userId,
              })),
            },
          }
        : {}),
    },
    include: {
      entries: true,
    },
  });
};

export const updateCollection = async (
  id: string,
  userId: string,
  data: {
    name?: string;
    description?: string | null;
    entryIds?: string[];
  }
) => {
  const { entryIds, ...collectionData } = data;

  return prisma.collection.update({
    where: {
      id,
      userId,
    },
    data: {
      ...collectionData,
      ...(entryIds !== undefined
        ? {
            entries: {
              set: entryIds.map((entryId) => ({
                id: entryId,
                userId,
              })),
            },
          }
        : {}),
    },
    include: {
      entries: true,
    },
  });
};

export const deleteCollection = async (
  id: string,
  userId: string
) => {
  const result = await prisma.collection.deleteMany({
    where: {
      id,
      userId,
    },
  });

  if (result.count === 0) {
    throw new Error("RECORD_NOT_FOUND");
  }
};
