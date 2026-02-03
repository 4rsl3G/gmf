"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function GobizPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function connect() {
    try {
      const r = await api<any>("/api/gobiz/login", { method: "POST", json: { email, password } });
      toast.success(`GoBiz connected ${r.data?.merchantId ? `(${r.data.merchantId})` : ""}`);
    } catch (e: any) {
      toast.error(e.message || "Gagal login GoBiz");
    }
  }

  async function me() {
    try {
      const r = await api<any>("/api/gobiz/me");
      toast.message("GoBiz /me", { description: r.data?.email || "OK" });
    } catch (e: any) {
      toast.error(e.message || "Gagal");
    }
  }

  async function logout() {
    await api<any>("/api/gobiz/logout", { method: "POST" });
    toast.success("GoBiz disconnected");
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-white/10 glass">
        <CardHeader>
          <CardTitle>GoBiz</CardTitle>
          <CardDescription>Login GoBiz untuk akses journals/search (mutasi).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label>Email GoBiz</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-2xl" />
          </div>
          <div className="space-y-2">
            <Label>Password GoBiz</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-2xl" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="rounded-2xl btn-pop bg-emerald-500 hover:bg-emerald-500/90 text-black font-semibold" onClick={connect}>
              Connect
            </Button>
            <Button className="rounded-2xl btn-pop" variant="secondary" onClick={me}>Check /me</Button>
            <Button className="rounded-2xl btn-pop" variant="secondary" onClick={logout}>Disconnect</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}