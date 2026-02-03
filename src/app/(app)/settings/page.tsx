"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [payload, setPayload] = useState("");
  const [exists, setExists] = useState(false);

  useEffect(() => {
    (async () => {
      const r = await api<any>("/api/settings/qris-static/exists", { silent: true });
      setExists(!!r.data?.exists);
    })().catch(() => {});
  }, []);

  async function save() {
    try {
      await api<any>("/api/settings/qris-static", { method: "POST", json: { payload } });
      toast.success("QRIS statis disimpan");
      setExists(true);
      setPayload("");
    } catch (e: any) {
      toast.error(e.message || "Gagal simpan");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-white/10 glass">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Set QRIS statis untuk generate QRIS dinamis (amount + CRC).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm text-white/70">
            Status: {exists ? <span className="text-emerald-200">Sudah di-set</span> : <span className="text-yellow-200">Belum</span>}
          </div>

          <Textarea
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
            placeholder="Paste payload QRIS statis: 000201..."
            className="min-h-28 rounded-2xl"
          />

          <Button className="rounded-2xl btn-pop bg-emerald-500 hover:bg-emerald-500/90 text-black font-semibold" onClick={save}>
            Save QRIS Static
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}