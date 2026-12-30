"use client";

import { LoginInput } from "@/lib/schemas/auth";
import { SessionUser } from "@/types/auth";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiFetch, ApiError } from "@/lib/api/client";

export type LoginResult = "ok" | "invalid" | "locked" | "server-error";

type AuthContextValue = {
  user: SessionUser | null;
  isLoading: boolean;
  login: (values: LoginInput) => Promise<LoginResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadUser() {
      try {
        const data = await apiFetch<{ user: SessionUser }>("/api/auth/me", {
          redirectOn401: false,
        });
        if (!ignore) setUser(data.user);
      } catch {
        if (!ignore) setUser(null);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadUser();
    return () => {
      ignore = true;
    };
  }, []);

  async function login(values: LoginInput): Promise<LoginResult> {
    try {
      const data = await apiFetch<{ user: SessionUser }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(values),
        redirectOn401: false,
      });
      setUser(data.user);
      return "ok";
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) return "invalid";
        if (error.status === 429) return "locked";
        return "server-error";
      }
      throw error;
    }
  }
  async function logout() {
    await apiFetch<void>("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <AuthContext value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}
