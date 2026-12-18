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

export type LoginResult = "ok" | "invalid" | "server-error";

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
        const res = await fetch("/api/auth/me");
        if (!res.ok) return;
        const data: { user: SessionUser } = await res.json();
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
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    if (res.status === 401) return "invalid";
    if (!res.ok) return "server-error";
    const data: { user: SessionUser } = await res.json();
    setUser(data.user);
    return "ok";
  }
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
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
