"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import { ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { CardMotion } from "@/components/motion/CardMotion";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("admin");
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");
  const [agree, setAgree] = useState(true);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (!name.trim()) return toast.error("Nama wajib diisi");
    if (!email.trim()) return toast.error("Email wajib diisi");
    if (pass.length < 6) return toast.error("Password minimal 6 karakter");
    if (pass !== pass2) return toast.error("Konfirmasi password tidak sama");
    if (!agree) return toast.error("Setujui syarat & ketentuan");

    try {
      setLoading(true);
      await api("/api/auth/register", {
        method: "POST",
        json: { name, email, password: pass },
      });
      toast.success("Register sukses, silakan login");
      router.replace("/login");
    } catch (e: any) {
      toast.error(e.message || "Register gagal");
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

            <Button
              type="button"
              variant="ghost"
              className="rounded-2xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
              onClick={() => router.push("/login")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Login
            </Button>
          </div>

          <div>
            <CardTitle className="text-2xl">Register</CardTitle>
            <CardDescription className="text-white/60">
              Buat akun untuk akses dashboard deposit & mutasi.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* compact enterprise: 2 col on desktop */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-white/70">Nama</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kamu" />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70">Email</Label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@mail.com" />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70">Password</Label>
              <Input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Minimal 6 karakter" />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70">Konfirmasi Password</Label>
              <Input type="password" value={pass2} onChange={(e) => setPass2(e.target.value)} placeholder="Ulangi password" />
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <Checkbox checked={agree} onCheckedChange={(v) => setAgree(!!v)} className="mt-0.5" />
            <div className="text-xs text-white/65 leading-relaxed">
              Dengan mendaftar, kamu setuju dengan{" "}
              <span className="text-emerald-200">Syarat & Ketentuan</span> dan{" "}
              <span className="text-emerald-200">Kebijakan Privasi</span>.
            </div>
          </div>

          <Button
            disabled={loading}
            onClick={onSubmit}
            className="w-full h-11 rounded-2xl btn-pop bg-emerald-500 hover:bg-emerald-500/90 text-black font-semibold"
          >
            {loading ? "Membuat akun..." : "Register"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <div className="text-center text-xs text-white/55">
            Sudah punya akun?{" "}
            <Link className="text-emerald-200 hover:underline" href="/login">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </CardMotion>
  );
}