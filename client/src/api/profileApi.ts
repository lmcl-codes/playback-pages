import { apiRequest } from "./api";

export type UserProfile = {
  id: string;
  email: string;
  displayName: string | null;
  bio: string | null;
  createdAt: string;
  updatedAt: string;
};

export type UpdateProfileData = {
  displayName: string;
  bio: string;
};

export const getProfile = async (): Promise<UserProfile> => {
  const response = await apiRequest<{ user: UserProfile }>("/profile");

  return response.user;
};

export const updateProfile = async (
  profile: UpdateProfileData
): Promise<UserProfile> => {
  const response = await apiRequest<{ user: UserProfile }>(
    "/profile",
    {
      method: "PATCH",
      body: JSON.stringify(profile),
    }
  );

  return response.user;
};
