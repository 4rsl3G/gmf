"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { api } from "@/lib/api";
import { useAuth } from "@/store/auth.store";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { ShieldCheck, ArrowRight, Lock } from "lucide-react";
import { CardMotion } from "@/components/motion/CardMotion";

export default function LoginPage() {
  const [email, setEmail] = useState("admin");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setSession } = useAuth();
  const router = useRouter();

  async function onSubmit() {
    if (!email.trim()) return toast.error("Email wajib diisi");
    if (!password) return toast.error("Password wajib diisi");

    try {
      setLoading(true);
      const res = await api<any>("/api/auth/login", { method: "POST", json: { email, password } });

      setSession(res?.data?.accessToken ?? "cookie", res?.data?.user ?? null);
      toast.success("Login sukses");
      router.replace("/dashboard");
    } catch (e: any) {
      toast.error(e.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  }

  return (
    <CardMotion>
      <Card
        className="
          rounded-[28px]
          border border-white/12
          bg-[rgba(20,40,32,.72)]
          backdrop-blur-xl
          shadow-[0_30px_80px_rgba(0,0,0,.45)]
          transition-transform duration-200 hover:-translate-y-[2px]
        "
      >
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500/15 ring-1 ring-emerald-400/25">
                <ShieldCheck className="h-5 w-5 text-emerald-200" />
              </div>
              <div>
                <div className="text-sm font-semibold">PansaGroup</div>
                <div className="text-xs text-white/60">Enterprise Dashboard</div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <Lock className="h-3.5 w-3.5 text-emerald-200" />
              Secure Login
            </div>
          </div>

          <div>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription className="text-white/60">
              Masuk untuk mengelola deposit QRIS dan mutasi realtime.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/70">Email</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@mail.com" />
          </div>

          <div className="space-y-2">
            <Label className="text-white/70">Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>

          <Button
            disabled={loading}
            onClick={onSubmit}
            className="w-full h-11 rounded-2xl btn-pop bg-emerald-500 hover:bg-emerald-500/90 text-black font-semibold"
          >
            {loading ? "Masuk..." : "Login"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <div className="flex items-center justify-between text-xs text-white/55">
            <span>Need access? Contact admin.</span>
            <Link className="text-emerald-200 hover:underline" href="/register">
              Register
            </Link>
          </div>
        </CardContent>
      </Card>
    </CardMotion>
  );
}