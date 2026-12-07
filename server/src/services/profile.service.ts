import prisma from "../config/database.js";

export const getUserProfile = async (userId: string) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      displayName: true,
      bio: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const updateUserProfile = async (
  userId: string,
  displayName: string,
  bio: string
) => {
  return prisma.user.update({
    where: { id: userId },
    data: {
      displayName,
      bio,
    },
    select: {
      id: true,
      email: true,
      displayName: true,
      bio: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};
