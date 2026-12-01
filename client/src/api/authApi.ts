import { apiRequest } from "./api";

export interface AuthUser {
  id: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
  token: string;
}

export const registerUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  return apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  return apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

export const getCurrentUser = async (): Promise<{ user: AuthUser }> => {
  return apiRequest<{ user: AuthUser }>("/auth/me");
};