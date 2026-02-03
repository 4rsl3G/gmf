import { ShieldCheck } from "lucide-react";

export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500/15 ring-1 ring-emerald-400/25">
        <ShieldCheck className="h-5 w-5 text-emerald-200" />
      </div>
      <div>
        <div className="text-sm font-semibold">PansaGroup</div>
        <div className="text-xs text-white/60">Enterprise Dashboard</div>
      </div>
    </div>
  );
}