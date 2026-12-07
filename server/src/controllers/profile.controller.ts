import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import {
  getUserProfile,
  updateUserProfile,
} from "../services/profile.service.js";

export const getProfile = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const user = await getUserProfile(req.userId!);

    if (!user) {
      res.status(404).json({
        message: "User account not found.",
      });
      return;
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      message: "Unable to retrieve profile information.",
    });
  }
};

export const updateProfile = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { displayName, bio } = req.body;

    if (
      typeof displayName !== "string" ||
      typeof bio !== "string"
    ) {
      res.status(400).json({
        message: "Display name and bio must be strings.",
      });
      return;
    }

    if (displayName.trim().length > 50) {
      res.status(400).json({
        message: "Display name must not exceed 50 characters.",
      });
      return;
    }

    if (bio.length > 300) {
      res.status(400).json({
        message: "Bio must not exceed 300 characters.",
      });
      return;
    }

    const user = await updateUserProfile(
      req.userId!,
      displayName.trim(),
      bio.trim()
    );

    res.status(200).json({
      message: "Profile updated successfully.",
      user,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      message: "Unable to update profile information.",
    });
  }
};
