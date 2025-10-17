"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getCurrentUser,
  logout as authLogout,
  login as authLogin,
  signup as authSignup,
  type User,
} from "@/lib/auth/utils";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const result = authLogin(email, password);
    if (result.success && result.user) {
      setUser(result.user);
    }
    return result;
  }, []);

  const signup = useCallback(
    (email: string, password: string, username: string) => {
      const result = authSignup(email, password, username);
      if (result.success) {
        const currentUser = getCurrentUser();
        setUser(currentUser);
      }
      return result;
    },
    []
  );

  const logout = useCallback(() => {
    authLogout();
    setUser(null);
  }, []);

  return {
    user,
    isLoggedIn: user !== null,
    isLoading,
    login,
    signup,
    logout,
  };
}
