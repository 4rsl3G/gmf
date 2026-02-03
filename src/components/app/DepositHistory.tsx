"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fmtDate, rupiah } from "@/lib/format";
import { InvoiceDialog } from "./InvoiceDialog";
import { PageSkeleton } from "./PageSkeleton";

export function DepositHistory() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [invoice, setInvoice] = useState<any | null>(null);

  async function load() {
    setLoading(true);
    try {
      const r = await api<any>("/api/deposit/history", { silent: true });
      setRows(r.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function viewInvoice(depositId: string) {
    const r = await api<any>(`/api/deposit/${depositId}/invoice`, { silent: false });
    setInvoice(r.data);
    setOpen(true);
  }

  if (loading) return <PageSkeleton lines={7} />;

  return (
    <>
      <Card className="rounded-3xl border-white/10 glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Riwayat Deposit</CardTitle>
          <Button variant="secondary" className="rounded-2xl btn-pop" onClick={load}>Refresh</Button>
        </CardHeader>

        <CardContent className="space-y-2">
          {rows.map((d) => (
            <div key={d.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="space-y-1">
                <div className="text-sm font-medium">
                  {rupiah(d.requestedAmount || d.amount || 0)}{" "}
                  <Badge className="ml-2 rounded-2xl bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/15">
                    {d.status}
                  </Badge>
                </div>
                <div className="text-xs text-white/60">{fmtDate(d.createdAt)}</div>
                {d.refId ? <div className="text-xs font-mono text-white/60">{d.refId}</div> : null}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  className="rounded-2xl btn-pop"
                  onClick={() => viewInvoice(d.id)}
                  disabled={d.status !== "MATCHED"}
                >
                  Invoice
                </Button>
              </div>
            </div>
          ))}
          {!rows.length && <div className="py-10 text-center text-sm text-white/60">Belum ada riwayat deposit</div>}
        </CardContent>
      </Card>

      <InvoiceDialog open={open} onOpenChange={setOpen} invoice={invoice} />
    </>
  );
}