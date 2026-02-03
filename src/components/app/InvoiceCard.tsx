"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { rupiah } from "@/lib/format";

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-white/60">{label}</div>
      <div className={mono ? "font-mono text-xs text-white" : "text-white"}>{value}</div>
    </div>
  );
}

export function InvoiceCard({ invoice }: { invoice: any }) {
  return (
    <Card className="rounded-3xl border-white/10 glass">
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Invoice Sukses</CardTitle>
          <Badge className="rounded-2xl bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/20">
            SUCCESS
          </Badge>
        </div>
        <div className="text-xs text-white/60">
          Invoice: <span className="text-white">{invoice.invoiceNo}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-2 text-sm">
        <Row label="Paid Amount" value={rupiah(invoice.paidAmount)} />
        <Row label="Payment Type" value={invoice.paymentType || "qris"} />
        <Row label="Issuer" value={invoice.issuer || "-"} />
        <Row label="Ref ID" value={invoice.refId} mono />
        <div className="mt-3 rounded-2xl bg-white/5 p-3 text-xs text-white/65">
          Deposit sudah tercatat. QRIS tidak ditampilkan lagi.
        </div>
      </CardContent>
    </Card>
  );
}