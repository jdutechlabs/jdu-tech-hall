// src/hooks/useToast.tsx
// Global toast/banner system — replaces every alert()/confirm() call.
// Non-blocking, auto-dismissing notifications rendered in a fixed container.

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'info', duration = 4000) => {
    const id = nextId++;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto px-4 py-3 rounded-lg shadow-lg backdrop-blur-md border text-sm font-medium animate-slide-in ${
              toast.type === 'success'
                ? 'bg-emerald-900/80 border-emerald-500/40 text-emerald-100'
                : toast.type === 'error'
                ? 'bg-red-900/80 border-red-500/40 text-red-100'
                : toast.type === 'warning'
                ? 'bg-amber-900/80 border-amber-500/40 text-amber-100'
                : 'bg-slate-800/80 border-slate-500/40 text-slate-100'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}