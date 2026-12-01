import {
  createContext,
  useContext,
  useState,
} from "react";

import type { ReactNode } from "react";

import type { AuthUser } from "../api/authApi";
import { loginUser, registerUser } from "../api/authApi";
import {
  getToken,
  setToken,
  removeToken,
} from "../api/authStorage";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [token, setAuthToken] = useState<string | null>(
    () => getToken()
  );

  const [user, setUser] = useState<AuthUser | null>(() => {
    const storedUser = sessionStorage.getItem(
      "playback-pages-user"
    );

    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = async (email: string, password: string) => {
    const response = await loginUser(email, password);

    setToken(response.token);
    setAuthToken(response.token);

    setUser(response.user);
    sessionStorage.setItem(
      "playback-pages-user",
      JSON.stringify(response.user)
    );
  };

  const register = async (email: string, password: string) => {
    const response = await registerUser(email, password);

    setToken(response.token);
    setAuthToken(response.token);

    setUser(response.user);
    sessionStorage.setItem(
      "playback-pages-user",
      JSON.stringify(response.user)
    );
  };

  const logout = () => {
    removeToken();
    sessionStorage.removeItem("playback-pages-user");

    setAuthToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider."
    );
  }

  return context;
};