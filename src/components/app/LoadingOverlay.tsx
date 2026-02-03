"use client";

import { useUI } from "@/store/ui.store";

export function LoadingOverlay() {
  const busy = useUI((s) => s.busy);
  if (!busy) return null;

  return (
    <div className="fixed inset-0 z-[999] grid place-items-center bg-black/55 backdrop-blur-sm">
      <div className="glass rounded-3xl px-5 py-4 pop-in">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-500/15 ring-1 ring-emerald-400/25 shimmer" />
          <div>
            <div className="text-sm font-semibold">Processing…</div>
            <div className="text-xs text-white/60">PansaGroup secure pipeline</div>
          </div>
        </div>
      </div>
    </div>
  );
}