"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { pansaWS } from "@/lib/ws";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { QRCard } from "@/components/app/QRCard";
import { InvoiceCard } from "@/components/app/InvoiceCard";
import { DepositHistory } from "@/components/app/DepositHistory";

type DepositCreateRes = {
  ok: true;
  data: {
    deposit: any;
    qris: { payload: string; amount: number } | null;
    countdownSeconds: number;
    invoice?: any;
  };
};

export default function DepositPage() {
  const [amount, setAmount] = useState("50000");

  const [deposit, setDeposit] = useState<any | null>(null);
  const [qris, setQris] = useState<{ payload: string; amount: number } | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [invoice, setInvoice] = useState<any | null>(null);

  // restore active deposit
  useEffect(() => {
    (async () => {
      try {
        const res = await api<any>("/api/deposit/active", { silent: true });
        if (res?.data?.deposit) {
          setDeposit(res.data.deposit);
          setQris(res.data.qris);
          setCountdown(res.data.countdownSeconds);
          setInvoice(null);
        }
      } catch {}
    })();
  }, []);

  // ws events
  useEffect(() => {
    const off = pansaWS.on((msg) => {
      if (msg.type === "deposit:expired") {
        setQris(null);
        setCountdown(0);
        setDeposit((d: any) => (d ? { ...d, status: "EXPIRED" } : d));
        toast.warning("Deposit expired");
      }
      if (msg.type === "deposit:matched") {
        setInvoice(msg.data);
        setQris(null);
        setCountdown(0);
        setDeposit((d: any) => (d ? { ...d, status: "MATCHED" } : d));
        toast.success("Deposit matched ✅");
      }
    });
    return off;
  }, []);

  // countdown tick (only when QR exists)
  useEffect(() => {
    if (!qris || countdown <= 0) return;
    const t = setInterval(() => setCountdown((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(t);
  }, [qris, countdown]);

  const canShowQR = useMemo(() => qris && countdown > 0 && !invoice, [qris, countdown, invoice]);

  async function createDeposit() {
    try {
      const base = Number(amount);
      if (!base || base < 1000) return toast.error("Nominal tidak valid");

      const res = await api<DepositCreateRes>("/api/deposit/create", { method: "POST", json: { amount: base } });

      setDeposit(res.data.deposit);
      setInvoice(res.data.invoice || null);

      if (res.data.qris) {
        setQris(res.data.qris);
        setCountdown(res.data.countdownSeconds);
      } else {
        setQris(null);
        setCountdown(0);
      }

      toast.success("Deposit dibuat");
    } catch (e: any) {
      toast.error(e.message || "Gagal membuat deposit");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-white/10 glass">
        <CardHeader>
          <CardTitle>Deposit</CardTitle>
          <CardDescription>Nominal → QRIS dinamis → countdown 30 menit → matched = invoice sukses.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Input className="rounded-2xl" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="50000" />
          <Button className="rounded-2xl btn-pop bg-emerald-500 hover:bg-emerald-500/90 text-black font-semibold" onClick={createDeposit}>
            Deposit
          </Button>
        </CardContent>
      </Card>

      {invoice ? (
        <InvoiceCard invoice={invoice} />
      ) : canShowQR ? (
        <QRCard payload={qris!.payload} amount={qris!.amount} countdown={countdown} />
      ) : (
        <Card className="rounded-3xl border-white/10 glass">
          <CardContent className="py-10 text-center text-sm text-white/65">
            Tidak ada deposit aktif. Buat deposit untuk menampilkan QRIS.
          </CardContent>
        </Card>
      )}

      {/* Enterprise: history */}
      <DepositHistory />
    </div>
  );
}