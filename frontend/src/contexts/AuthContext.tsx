"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { authAPI, userAPI } from "@/services/api";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (name: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Use lazy initialization to read token from localStorage
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  });
  // Use lazy initialization: only loading if there's a token to validate
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("token") !== null;
  });
  const [mounted, setMounted] = useState(() => typeof window !== "undefined");

  // Fetch user profile when token exists
  useEffect(() => {
    if (!mounted || !token) return;

    let isMounted = true;

    userAPI
      .getProfile(token)
      .then((response) => {
        if (isMounted && response.data) {
          setUser({
            id: response.data.id,
            name: response.data.name,
            email: response.data.email,
          });
        }
      })
      .catch(() => {
        if (isMounted) {
          localStorage.removeItem("token");
          setToken(null);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [token, mounted]);

  const login = async (email: string, password: string) => {
    const response = await authAPI.login({ email, password });
    if (response.data) {
      const { user: userData, token: newToken } = response.data;
      setUser(userData);
      setToken(newToken);
      localStorage.setItem("token", newToken);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await authAPI.register({ name, email, password });
    if (response.data) {
      const { user: userData, token: newToken } = response.data;
      setUser(userData);
      setToken(newToken);
      localStorage.setItem("token", newToken);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  const updateUser = async (name: string) => {
    if (!token) return;
    const response = await userAPI.updateProfile(token, { name });
    if (response.data) {
      setUser({
        id: response.data.id,
        name: response.data.name,
        email: response.data.email,
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
