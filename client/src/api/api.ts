import { getToken } from "./authStorage";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const token = getToken();

  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (
      response.status === 401 &&
      token &&
      endpoint !== "/auth/login" &&
      endpoint !== "/auth/register"
    ) {
      window.dispatchEvent(new Event("auth:unauthorized"));
    }

    throw new Error(
      data?.message || "Something went wrong with the API request."
    );
  }

  return data as T;
};