"use client";

import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { LoadingOverlay } from "./LoadingOverlay";
import { pansaWS } from "@/lib/ws";
import { useAuth } from "@/store/auth.store";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/api";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { token, hydrate, setSession, clear } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => { hydrate(); }, [hydrate]);

  // client guard
  useEffect(() => {
    const isAuth = pathname.startsWith("/login") || pathname.startsWith("/register");
    if (!token && !isAuth) router.replace("/login");
  }, [token, pathname, router]);

  // load profile once (enterprise)
  useEffect(() => {
    (async () => {
      try {
        if (!token) return;
        const me = await api<any>("/api/profile/me", { silent: true });
        setSession(token, me.data);
        pansaWS.connect();
      } catch {
        clear();
        router.replace("/login");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (!token) return null;

  return (
  <div className="min-h-dvh">
    <div className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-enterprise-app" />
      <div className="absolute inset-0 pansa-grid" />
      <div className="absolute inset-0 noise" />
      <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/18 blur-3xl floaty" />
      <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-emerald-500/10 blur-3xl" />
    </div>

    <LoadingOverlay />

    <div className="grid lg:grid-cols-[280px_1fr]">
      <aside className="sticky top-0 hidden h-dvh lg:block">
        <Sidebar />
      </aside>

      <div className="min-h-dvh">
        <Topbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-6 lg:px-8 pop-in">
          {children}
        </main>
      </div>
    </div>
  </div>
);
}