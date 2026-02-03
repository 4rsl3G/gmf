"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/auth.store";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { MobileNav } from "./MobileNav";
import { api } from "@/lib/api";

export function Topbar() {
  const { user, clear, mode } = useAuth();
  const router = useRouter();

  async function doLogout() {
    try {
      // if cookie mode, ask backend to clear cookie
      if (mode === "cookie") {
        await api("/api/auth/logout", { method: "POST", silent: true });
      }
    } catch {}
    clear();
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/25 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileNav />
          <div className="text-sm text-white/70">
            {user ? (
              <span>Hi, <span className="text-white">{user.fullName || user.email}</span></span>
            ) : (
              <span className="text-white/40">Loading…</span>
            )}
          </div>
        </div>

        <Button variant="secondary" className="rounded-2xl btn-pop" onClick={doLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}