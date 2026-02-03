import { Enter } from "@/components/motion/Enter";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      {/* Background canvas (calm enterprise) */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-enterprise-canvas" />
        <div className="absolute inset-0 ambient ambient-drift" />
        <div className="absolute inset-0 pansa-grid" />
        <div className="absolute inset-0 noise" />
      </div>

      <div className="mx-auto grid min-h-dvh max-w-7xl grid-cols-1 items-center px-6 py-10 lg:grid-cols-2 lg:py-0">
        {/* Left: brand hero */}
        <div className="relative hidden lg:flex h-full items-center">
          <Enter>
            <div className="max-w-xl space-y-5">
              <div className="text-sm text-white/60">
                PansaGroup • Enterprise Platform
              </div>

              <h1 className="text-4xl font-semibold leading-tight">
                Kelola <span className="text-emerald-300">deposit</span>,{" "}
                <span className="text-emerald-300">mutasi</span>, dan{" "}
                <span className="text-emerald-300">invoice</span>
                <br />
                dalam satu dashboard.
              </h1>

              <p className="text-white/65 max-w-md leading-relaxed">
                Dirancang untuk operasional serius: QRIS dinamis, settlement realtime,
                audit rapi, dan kontrol penuh.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  "Realtime WebSocket",
                  "QRIS Dinamis + CRC",
                  "Audit & Riwayat",
                  "Admin & Role Control",
                ].map((x) => (
                  <div
                    key={x}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                  >
                    {x}
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/60 leading-relaxed">
                Tip: gunakan akun admin untuk setup GoBiz & payload QRIS, lalu user tinggal pakai deposit + mutasi.
              </div>
            </div>
          </Enter>
        </div>

        {/* Right: form */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <Enter>{children}</Enter>
          </div>
        </div>
      </div>
    </div>
  );
}