"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { isAxiosError } from "axios";
import * as authApi from "../api/auth.api";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
}

export interface LoginResponse {
  token: string;
  user: User;
}

type AuthContextType = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<LoginResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("token");
    const verification = token ? authApi.getCurrentUser().then(({ data }) => data) : Promise.resolve(null);
    verification.then((user) => {
      if (!active) return;
      if (token && user?.role === "admin") setSession({ token, user });
      else localStorage.removeItem("token");
    }).catch(() => {
      if (active) localStorage.removeItem("token");
    }).finally(() => {
      if (active) setIsLoading(false);
    });
    return () => { active = false; };
  }, []);

  async function login(email: string, password: string) {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await authApi.login(email, password);
      if (data.user.role !== "admin") {
        setError("Portal ini khusus admin.");
        return false;
      }
      localStorage.setItem("token", data.token);
      setSession(data);
      return true;
    } catch (error) {
      const status = isAxiosError(error) ? error.response?.status : undefined;
      setError(status === 400 || status === 401 ? "Email atau kata sandi salah." : "Layanan masuk belum bisa dihubungi. Coba lagi.");
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setSession(null);
    setError(null);
  }

  return (
    <AuthContext.Provider value={{
      user: session?.user ?? null, token: session?.token ?? null, isAuthenticated: !!session,
      isLoading, error, login, logout, clearError: () => setError(null),
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
