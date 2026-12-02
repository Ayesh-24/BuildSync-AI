"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Risk } from "@/lib/ai";

export function Logo({ light = true, size = 34 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src="/logo.png" alt="BuildSync AI" style={{ width: size, height: size }} className="rounded-[9px] object-cover" />
      <b className={`font-display text-[17px] font-extrabold ${light ? "text-white" : "text-navy-900"}`}>BuildSync <span className="text-amber">AI</span></b>
    </span>
  );
}

const NAV = [
  { href: "/app", label: "Dashboard", icon: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" },
  { href: "/app/projects", label: "Projects", icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" },
  { href: "/app/schedule", label: "Schedule", icon: "M4 6h16M4 12h10M4 18h13" },
  { href: "/app/expenses", label: "Expenses", icon: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18" },
  { href: "/app/materials", label: "Materials", icon: "M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8" },
  { href: "/app/workers", label: "Workers", icon: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 5.5a3.5 3.5 0 0 1 0 6.5M21 20c0-2.6-1.7-4.5-4-5.2" },
  { href: "/app/logs", label: "Daily Logs", icon: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" },
  { href: "/app/reports", label: "Reports", icon: "M4 20V10M10 20V4M16 20v-8M21 20H3" },
  { href: "/app/ai", label: "AI Assistant", icon: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" },
  { href: "/app/portal", label: "Client Portal", icon: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" },
];

export function Sidebar({ lowStock }: { lowStock: number }) {
  const path = usePathname();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  useEffect(() => { try { const u = localStorage.getItem("buildsync-user"); if (u) setUser(JSON.parse(u)); } catch {} }, []);
  return (
    <aside className="flex w-[210px] flex-none flex-col bg-navy-900 p-3 max-md:w-[58px]">
      <div className="px-1.5 pb-4 pt-1"><Link href="/"><span className="max-md:hidden"><Logo size={30} /></span><span className="md:hidden"><img src="/logo.png" alt="" className="h-[30px] w-[30px] rounded-lg object-cover" /></span></Link></div>
      <nav className="flex flex-col gap-0.5">
        {NAV.map(n => {
          const active = n.href === "/app" ? path === "/app" : path.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={`flex items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-[13px] font-medium ${active ? "bg-amber/15 text-white" : "text-slate-400 hover:text-white"}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={active ? "text-amber" : ""}><path d={n.icon} /></svg>
              <span className="max-md:hidden">{n.label}</span>
              {n.label === "Materials" && lowStock > 0 && <span className="ml-auto rounded-full bg-red-600 px-1.5 py-0.5 text-[9px] font-bold text-white max-md:hidden">{lowStock}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto max-md:hidden">
        <WeatherCard compact />
        <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-white/5 p-2.5">
          <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-amber text-[11px] font-extrabold text-[#1a1205]">{(user?.name || "AM").split(" ").map(x => x[0]).slice(0, 2).join("")}</span>
          <span className="min-w-0"><b className="block truncate text-[12px] text-white">{user?.name || "Ayesha Madni"}</b><span className="block text-[10.5px] text-slate-400">{user?.role || "Site Manager"}</span></span>
        </div>
      </div>
    </aside>
  );
}

export function WeatherCard({ compact = false }: { compact?: boolean }) {
  const [wx, setWx] = useState<{ temp: number; rain: boolean; label: string } | null>(null);
  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=31.5497&longitude=74.3436&current=temperature_2m,weather_code&daily=precipitation_probability_max&forecast_days=3&timezone=Asia%2FKarachi")
      .then(r => r.json())
      .then(j => {
        const temp = Math.round(j?.current?.temperature_2m ?? 31);
        const rainProb = j?.daily?.precipitation_probability_max?.[1] ?? 0;
        setWx({ temp, rain: rainProb >= 50, label: rainProb >= 50 ? `Rain likely tomorrow (${rainProb}%). AI suggests moving outdoor pours earlier.` : "Clear conditions ahead — outdoor work can proceed as planned." });
      })
      .catch(() => setWx({ temp: 31, rain: false, label: "Weather service unavailable — showing demo conditions." }));
  }, []);
  if (compact) return (
    <div className="rounded-xl border border-sky-400/30 bg-gradient-to-br from-[#1e3a5f] to-[#152c4c] p-3">
      <b className="text-[11px] text-white">☁ SITE WEATHER · LAHORE</b>
      <div className="font-display text-[20px] font-extrabold text-sky-300">{wx ? `${wx.temp}°C` : "…"}</div>
      <p className="text-[10.5px] leading-relaxed text-slate-400">{wx?.label || "Loading live weather…"}</p>
    </div>
  );
  return (
    <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-4">
      <div className="flex items-center justify-between"><b className="text-[13px]">☁ Site Weather — Lahore</b><span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700">LIVE</span></div>
      <div className="font-display mt-1 text-[30px] font-extrabold text-sky-600">{wx ? `${wx.temp}°C` : "…"}</div>
      <p className="text-[12.5px] leading-relaxed text-slate-600">{wx?.label || "Loading live weather…"}</p>
    </div>
  );
}

export function StatCard({ label, value, delta, deltaClass }: { label: string; value: string; delta: string; deltaClass: string }) {
  return (
    <div className="rounded-[13px] border border-slate-200 bg-white p-3.5">
      <small className="text-[10px] font-semibold tracking-wide text-slate-500">{label}</small>
      <b className="font-display mt-1 block text-[19px] font-extrabold">{value}</b>
      <div className={`mt-0.5 text-[11px] font-semibold ${deltaClass}`}>{delta}</div>
    </div>
  );
}

export function Bars({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="mt-4 flex h-[110px] items-end gap-2 pb-5">
      {data.map((d, i) => (
        <div key={i} className="relative flex-1 rounded-t-md rounded-b-[3px]" style={{ height: `${Math.max(8, (d.value / max) * 100)}%`, background: d.value === max ? "#f59e0b" : "#dbe4f0" }}>
          <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 text-[9px] text-slate-500">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function RiskList({ risks }: { risks: Risk[] }) {
  const sev: Record<string, string> = { HIGH: "bg-red-100 text-red-600", MED: "bg-amber-100 text-amber-700", LOW: "bg-green-100 text-green-600" };
  return (
    <div className="mt-3 grid gap-2">
      {risks.slice(0, 5).map((r, i) => (
        <div key={i} className="flex gap-2.5 rounded-[10px] border border-slate-200 bg-white p-2.5">
          <span className={`h-fit flex-none rounded-md px-1.5 py-0.5 text-[9px] font-extrabold ${sev[r.severity]}`}>{r.severity}</span>
          <p className="text-[12px] leading-relaxed text-slate-600"><b className="text-navy-900">{r.title}.</b> {r.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold text-slate-600">{label}</span>
      {children}
    </label>
  );
}
export const inputCls = "w-full rounded-[10px] border border-slate-300 bg-white px-3 py-2.5 text-[14px]";
export const btnAmber = "inline-flex items-center gap-2 rounded-[10px] bg-amber px-5 py-2.5 text-[14px] font-bold text-[#1a1205] hover:bg-amber-light";
export const btnNavy = "inline-flex items-center gap-2 rounded-[10px] bg-navy-900 px-5 py-2.5 text-[14px] font-bold text-white hover:bg-navy-700";
export const btnGhost = "inline-flex items-center gap-2 rounded-[10px] border border-slate-300 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:border-amber";
