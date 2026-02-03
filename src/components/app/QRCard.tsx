"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QRCodeCanvas } from "qrcode.react";
import { rupiah } from "@/lib/format";

export function QRCard({ payload, amount, countdown }: { payload: string; amount: number; countdown: number }) {
  return (
    <Card className="rounded-3xl border-white/10 glass">
      <CardHeader className="space-y-1">
        <CardTitle className="text-base">Scan QRIS</CardTitle>
        <div className="text-sm text-white/70">
          Nominal: <span className="text-white font-semibold">{rupiah(amount)}</span>
        </div>
        <div className="text-xs text-white/55">
          Sisa waktu: {Math.floor(countdown / 60)}:{String(countdown % 60).padStart(2, "0")}
        </div>
      </CardHeader>

      <CardContent className="grid place-items-center gap-4">
        <div className="rounded-3xl bg-white p-4 ring-1 ring-emerald-400/20">
          <QRCodeCanvas value={payload} size={240} />
        </div>
        <div className="w-full rounded-2xl bg-emerald-500/10 p-3 text-xs text-white/70 ring-1 ring-emerald-400/15">
          QR akan hilang saat <b>30 menit</b> atau <b>matched</b>.
        </div>
      </CardContent>
    </Card>
  );
}