"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { pansaWS } from "@/lib/ws";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fmtDate, rupiah } from "@/lib/format";
import { PageSkeleton } from "@/components/app/PageSkeleton";

export default function MutasiPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await api<any>("/api/mutasi/list", { silent: true });
      setRows(res.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load().catch(() => {}); }, []);

  useEffect(() => {
    const off = pansaWS.on((msg) => {
      if (msg.type === "mutasi:new") {
        setRows((prev) => [msg.data, ...prev].slice(0, 200));
      }
      if (msg.type === "mutasi:sync:done") {
        toast.success(`Sync done: +${msg.data.inserted}, matched ${msg.data.matched}`);
      }
    });
    return off;
  }, []);

  async function sync(mode: "today" | "yesterday") {
    try {
      setSyncing(true);
      const r = await api<any>("/api/mutasi/sync", { method: "POST", json: { mode } });
      toast.success(`Fetched ${r.totalFetched} • inserted ${r.inserted}`);
      await load();
    } catch (e: any) {
      toast.error(e.message || "Sync gagal");
    } finally {
      setSyncing(false);
    }
  }

  if (loading) return <PageSkeleton lines={9} />;

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-white/10 glass">
        <CardHeader>
          <CardTitle>Mutasi</CardTitle>
          <CardDescription>Sync manual (hemat). WS update saat ada insert data baru.</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button className="rounded-2xl btn-pop bg-emerald-500 hover:bg-emerald-500/90 text-black font-semibold" onClick={() => sync("today")} disabled={syncing}>
            Sync Today
          </Button>
          <Button className="rounded-2xl btn-pop" variant="secondary" onClick={() => sync("yesterday")} disabled={syncing}>
            Sync Yesterday
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-white/10 glass">
        <CardHeader>
          <CardTitle className="text-base">Riwayat</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {rows.map((x) => (
            <div key={x.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="space-y-1">
                <div className="text-sm">
                  {rupiah(x.amount)}{" "}
                  <Badge className="ml-2 rounded-2xl bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/15">
                    {x.paymentType || "qris"}
                  </Badge>
                </div>
                <div className="text-xs text-white/60 font-mono">{x.refId}</div>
              </div>
              <div className="text-xs text-white/60">{fmtDate(x.occurredAt)}</div>
            </div>
          ))}
          {!rows.length && <div className="py-10 text-center text-sm text-white/60">Belum ada data mutasi</div>}
        </CardContent>
      </Card>
    </div>
  );
}