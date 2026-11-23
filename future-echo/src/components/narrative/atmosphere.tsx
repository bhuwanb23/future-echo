import type { ReactNode } from "react";

export function Atmosphere({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "radial-gradient(circle at center, #172036, #0b1020)" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(110,231,255,0.14),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#0b1020]/30 to-[#0b1020]" />
      {children}
    </div>
  );
}
