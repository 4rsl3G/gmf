"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/store/auth.store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageSkeleton } from "@/components/app/PageSkeleton";

export default function AdminPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      if (user?.role !== "ADMIN") { setLoading(false); return; }
      setLoading(true);
      try {
        const r = await api<any>("/api/admin/users", { silent: true });
        setRows(r.data || []);
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.role]);

  if (loading) return <PageSkeleton lines={8} />;

  if (user?.role !== "ADMIN") {
    return (
      <Card className="rounded-3xl border-white/10 glass">
        <CardContent className="py-10 text-center text-sm text-white/60">Forbidden</CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-3xl border-white/10 glass">
      <CardHeader>
        <CardTitle>User Management</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {rows.map((u) => (
          <div key={u.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
            <div>
              <div className="text-sm">{u.email}</div>
              <div className="text-xs text-white/60">{u.fullName || "-"}</div>
            </div>
            <Badge className="rounded-2xl bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/15">
              {u.role}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}