"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store/auth.store";
import { BrandMark } from "./BrandMark";
import { LayoutDashboard, Store, Wallet, ArrowLeftRight, Settings, Users } from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/gobiz", label: "GoBiz", icon: Store },
  { href: "/deposit", label: "Deposit", icon: Wallet },
  { href: "/mutasi", label: "Mutasi", icon: ArrowLeftRight },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <aside className="h-full border-r border-white/10 bg-black/30 backdrop-blur">
      <div className="p-5">
        <BrandMark />
      </div>

      <nav className="px-3">
        <div className="space-y-1">
          {nav.map((n) => {
            const Icon = n.icon;
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition hover:bg-emerald-500/10",
                  active && "bg-emerald-500/10 ring-1 ring-emerald-400/15"
                )}
              >
                <Icon className={cn("h-4 w-4 text-white/80 group-hover:text-emerald-200", active && "text-emerald-200")} />
                <span className={cn("text-white/85 group-hover:text-white", active && "text-white")}>{n.label}</span>
              </Link>
            );
          })}
        </div>

        {user?.role === "ADMIN" && (
          <div className="mt-6">
            <div className="px-2 text-xs font-medium text-white/60">Admin</div>
            <Link
              href="/admin"
              onClick={onNavigate}
              className={cn(
                "mt-2 flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition hover:bg-emerald-500/10",
                pathname.startsWith("/admin") && "bg-emerald-500/10 ring-1 ring-emerald-400/15"
              )}
            >
              <Users className="h-4 w-4 text-emerald-200" />
              <span>User Management</span>
            </Link>
          </div>
        )}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 text-xs text-white/45">
        © {new Date().getFullYear()} PansaGroup
      </div>
    </aside>
  );
}