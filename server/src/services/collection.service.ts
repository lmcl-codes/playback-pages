
import prisma from "../config/database.js";

// Get all collections
export const getAllCollections = async () => {
  return prisma.collection.findMany({
    include: {
      entries: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Get a collection by ID
export const getCollectionById = async (id: string) => {
  return prisma.collection.findUnique({
    where: { id },
    include: {
      entries: true,
    },
  });
};

// Create a new collection
export const createCollection = async (data: {
  name: string;
  description?: string | null;
  entryIds?: string[];
}) => {
  const { entryIds, ...collectionData } = data;

  return prisma.collection.create({
    data: {
      ...collectionData,
      ...(entryIds && entryIds.length > 0
        ? {
            entries: {
              connect: entryIds.map((id) => ({ id })),
            },
          }
        : {}),
    },
    include: {
      entries: true,
    },
  });
};

 // Update an existing collection
export const updateCollection = async (
  id: string,
  data: {
    name?: string;
    description?: string | null;
    entryIds?: string[];
  }
) => {
  const { entryIds, ...collectionData } = data;

  return prisma.collection.update({
    where: { id },
    data: {
      ...collectionData,
      ...(entryIds !== undefined
        ? {
            entries: {
              set: entryIds.map((entryId) => ({ id: entryId })),
            },
          }
        : {}),
    },
    include: {
      entries: true,
    },
  });
};

 // Delete a collection
export const deleteCollection = async (id: string) => {
  return prisma.collection.delete({
    where: { id },
  });
};
