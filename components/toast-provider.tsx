"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useMemo, useState } from "react";

type Toast = {
  id: number;
  title: string;
  description?: string;
};

const ToastContext = createContext<{ showToast: (title: string, description?: string) => void } | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const value = useMemo(
    () => ({
      showToast: (title: string, description?: string) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, title, description }]);
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, 2500);
      }
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-3">
        {toasts.map((toast) => (
          <div key={toast.id} className="rounded-3xl border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur">
            <div className="font-medium">{toast.title}</div>
            {toast.description && <div className="mt-1 text-sm text-muted-foreground">{toast.description}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
