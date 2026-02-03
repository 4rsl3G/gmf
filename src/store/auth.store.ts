import { create } from "zustand";
import { setAccessToken, getAccessToken, getAuthMode } from "@/lib/auth";

type User = { id: string; email: string; role: "USER" | "ADMIN"; fullName?: string | null };

type State = {
  token: string | null;
  user: User | null;
  hydrate: () => void;
  setSession: (token: string | null, user: User | null) => void;
  clear: () => void;
  mode: "cookie" | "localstorage";
};

export const useAuth = create<State>((set) => ({
  token: null,
  user: null,
  mode: (getAuthMode() as any) || "localstorage",
  hydrate: () => {
    const mode = getAuthMode();
    set({ mode: mode as any, token: mode === "localstorage" ? getAccessToken() : "cookie" });
  },
  setSession: (token, user) => {
    setAccessToken(token);
    set({ token: token ?? (getAuthMode() === "cookie" ? "cookie" : null), user });
  },
  clear: () => {
    setAccessToken(null);
    set({ token: null, user: null });
  },
}));