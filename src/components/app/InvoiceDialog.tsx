"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { InvoiceCard } from "./InvoiceCard";

export function InvoiceDialog({
  open,
  onOpenChange,
  invoice,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  invoice: any | null;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl border-white/10 bg-black/80 backdrop-blur rounded-3xl">
        <DialogHeader>
          <DialogTitle>Invoice Detail</DialogTitle>
        </DialogHeader>
        {invoice ? <InvoiceCard invoice={invoice} /> : <div className="text-sm text-white/60">No invoice</div>}
      </DialogContent>
    </Dialog>
  );
}