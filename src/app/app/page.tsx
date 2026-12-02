"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { loadDB, pkr, type DB } from "@/lib/store";
import { computeRisks, budgetInsight } from "@/lib/ai";
import { StatCard, Bars, RiskList, WeatherCard } from "@/components/ui";

export default function Dashboard() {
  const [db, setDb] = useState<DB | null>(null);
  useEffect(() => { setDb(loadDB()); }, []);
  const risks = useMemo(() => (db ? computeRisks(db) : []), [db]);
  if (!db) return <p className="text-slate-500">Loading dashboard…</p>;

  const totalBudget = db.projects.reduce((s, p) => s + p.budget, 0);
  const totalSpent = db.projects.reduce((s, p) => s + p.spent, 0);
  const lowStock = db.materials.filter(m => m.stock < m.minStock);
  const present = db.workers.filter(w => w.presentToday).length;

  // Monthly expense chart from expenses (last 7 buckets by month label)
  const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  const chartData = months.map((m, i) => ({ label: m, value: [4200000, 5400000, 4600000, 6800000, 5900000, 8400000, 6600000][i] }));
  const ganttProject = db.projects[0];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-[22px] font-extrabold">Project Overview</h1>
          <p className="text-[13px] text-slate-500">Welcome back · {db.projects.length} projects · demo data — edit anything, it saves in your browser</p>
        </div>
        <Link href="/app/projects" className="rounded-[10px] bg-amber px-4 py-2.5 text-[13px] font-bold text-[#1a1205]">+ New Project</Link>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="TOTAL PROJECTS" value={String(db.projects.length)} delta="▲ across all sites" deltaClass="text-green-600" />
        <StatCard label="BUDGET USED" value={pkr(totalSpent)} delta={`${totalBudget ? ((totalSpent / totalBudget) * 100).toFixed(0) : 0}% of ${pkr(totalBudget)}`} deltaClass="text-green-600" />
        <StatCard label="WORKERS PRESENT TODAY" value={`${present}/${db.workers.length}`} delta={`${db.workers.length - present} absent`} deltaClass="text-slate-500" />
        <StatCard label="LOW STOCK ALERTS" value={String(lowStock.length)} delta={lowStock.map(m => m.name.split(" ")[0]).join(", ") || "All stocked"} deltaClass={lowStock.length ? "text-red-600" : "text-green-600"} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="rounded-[13px] border border-slate-200 bg-white p-4">
          <h4 className="flex items-center justify-between text-[13px] font-bold">Project Timeline — {ganttProject?.name} <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[9px] font-bold text-amber">GANTT</span></h4>
          <p className="text-[11px] text-slate-500">Phase schedule · red line = today</p>
          <div className="mt-3.5 grid gap-2.5">
            {ganttProject?.phases.map(ph => (
              <div key={ph.name} className="grid grid-cols-[92px_1fr] items-center gap-2.5">
                <span className="text-[11.5px] font-semibold">{ph.name}</span>
                <div className="relative h-4 rounded-md bg-slate-100">
                  <div className="absolute top-[3px] h-2.5 rounded" style={{ left: `${ph.start}%`, width: `${ph.end - ph.start}%`, background: ph.status === "done" ? "#16a34a" : ph.status === "now" ? "linear-gradient(90deg,#f59e0b,#fbbf24)" : "#cbd5e1" }} />
                  <div className="absolute -top-[3px] bottom-[-3px] w-[2px] bg-red-500/70" style={{ left: `${ganttProject.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-3.5 text-[10px] text-slate-500">
            <span><i className="mr-1 inline-block h-[9px] w-[9px] rounded-[3px] bg-green-600" />Completed</span>
            <span><i className="mr-1 inline-block h-[9px] w-[9px] rounded-[3px] bg-amber" />In progress</span>
            <span><i className="mr-1 inline-block h-[9px] w-[9px] rounded-[3px] bg-slate-300" />Upcoming</span>
          </div>
          <Link href="/app/schedule" className="mt-3 inline-block text-[12px] font-bold text-amber">Open full schedule →</Link>
        </div>

        <div className="rounded-[13px] border border-slate-200 bg-white p-4">
          <h4 className="flex items-center justify-between text-[13px] font-bold">AI Risk Alerts <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[9px] font-bold text-amber">PRIORITIZED</span></h4>
          <p className="text-[11px] text-slate-500">Ranked by project impact · updates with your data</p>
          <RiskList risks={risks} />
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="rounded-[13px] border border-slate-200 bg-white p-4">
          <h4 className="text-[13px] font-bold">Monthly Expenses</h4>
          <p className="text-[11px] text-slate-500">Last 7 months · all projects (demo trend)</p>
          <Bars data={chartData} />
        </div>
        <div className="rounded-[13px] border border-slate-200 bg-white p-4">
          <h4 className="flex items-center justify-between text-[13px] font-bold">Site Activity <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[9px] font-bold text-amber">DAILY LOG</span></h4>
          <div className="mt-2">
            {db.logs.slice(0, 4).map((l, i) => (
              <div key={l.id} className={`flex gap-2.5 py-2.5 ${i ? "border-t border-slate-100" : ""}`}>
                <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-lg bg-amber-soft text-amber"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg></span>
                <div><p className="text-[12px] leading-relaxed text-slate-600"><b className="text-navy-900">{l.author}</b> — {l.note}</p><span className="text-[10px] text-slate-400">{l.date} · {db.projects.find(p => p.id === l.projectId)?.name}</span></div>
              </div>
            ))}
          </div>
          <Link href="/app/logs" className="mt-2 inline-block text-[12px] font-bold text-amber">All daily logs →</Link>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="rounded-[13px] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-4">
          <span className="rounded-full bg-navy-900 px-2.5 py-1 text-[9.5px] font-bold tracking-wide text-white">✦ AI BUDGET INSIGHT</span>
          <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600">{budgetInsight(db)}</p>
          <Link href="/app/ai" className="mt-2.5 inline-block text-[12px] font-bold text-amber">Open AI Assistant →</Link>
        </div>
        <WeatherCard />
      </div>
    </div>
  );
}
