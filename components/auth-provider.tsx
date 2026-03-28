"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { defaultStudentProfile } from "@/lib/data";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";
import { AuthUser, UserRole } from "@/lib/types";

type LoginPayload = {
  name: string;
  studentId: string;
  role: UserRole;
};

type AuthContextValue = {
  user: AuthUser | null;
  hydrated: boolean;
  login: (payload: LoginPayload) => AuthUser;
  loginAsGuestStudent: () => AuthUser;
  logout: () => void;
  switchIdentity: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function saveLoginDraft(user: { name: string; studentId: string } | null) {
  setStorageItem(storageKeys.loginDraft, {
    name: user?.name ?? defaultStudentProfile.name,
    studentId: user?.studentId ?? defaultStudentProfile.studentId
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(getStorageItem<AuthUser | null>(storageKeys.auth, null));
    setHydrated(true);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      hydrated,
      login: (payload) => {
        const nextUser: AuthUser = { ...payload, mode: "login" };
        setUser(nextUser);
        setStorageItem(storageKeys.auth, nextUser);
        saveLoginDraft(nextUser);
        return nextUser;
      },
      loginAsGuestStudent: () => {
        const nextUser: AuthUser = {
          name: defaultStudentProfile.name,
          studentId: defaultStudentProfile.studentId,
          role: "student",
          mode: "guest"
        };
        setUser(nextUser);
        setStorageItem(storageKeys.auth, nextUser);
        saveLoginDraft(nextUser);
        return nextUser;
      },
      logout: () => {
        saveLoginDraft(user);
        setUser(null);
        setStorageItem(storageKeys.auth, null);
      },
      switchIdentity: () => {
        saveLoginDraft(user);
        setUser(null);
        setStorageItem(storageKeys.auth, null);
      }
    }),
    [hydrated, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function getRoleLabel(user: AuthUser | null) {
  if (!user) return "";
  return user.role === "student" ? "学生" : "社团管理者";
}
