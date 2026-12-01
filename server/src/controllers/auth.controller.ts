import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { loginUser, registerUser, getUserById } from "../services/auth.service.js";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";

const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const register = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        message: "Email and password are required.",
      });
      return;
    }

    if (!isValidEmail(email.trim())) {
      res.status(400).json({
        message: "Please provide a valid email address.",
      });
      return;
    }

    if (password.trim().length < 8) {
      res.status(400).json({
        message: "Password must be at least 8 characters long.",
      });
      return;
    }

    const user = await registerUser(
      email.trim().toLowerCase(),
      password
    );

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      { userId: user.id },
      jwtSecret,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Account created successfully.",
      user,
      token,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "EMAIL_ALREADY_REGISTERED"
    ) {
      res.status(409).json({
        message: "An account with this email already exists.",
      });
      return;
    }

    console.error("Registration error:", error);

    res.status(500).json({
      message: "Unable to create your account.",
    });
  }
};

export const login = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        message: "Email and password are required.",
      });
      return;
    }

    if (!isValidEmail(email.trim())) {
      res.status(400).json({
        message: "Please provide a valid email address.",
      });
      return;
    }

    const user = await loginUser(
      email.trim().toLowerCase(),
      password
    );

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      { userId: user.id },
      jwtSecret,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful.",
      user,
      token,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "INVALID_CREDENTIALS"
    ) {
      res.status(401).json({
        message: "Invalid email or password.",
      });
      return;
    }

    console.error("Login error:", error);

    res.status(500).json({
      message: "Unable to log in.",
    });
  }
};

export const getCurrentUser = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const user = await getUserById(req.userId!);

    if (!user) {
      res.status(404).json({
        message: "User account not found.",
      });
      return;
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Get current user error:", error);

    res.status(500).json({
      message: "Unable to retrieve user information.",
    });
  }
};