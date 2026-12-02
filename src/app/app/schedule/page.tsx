"use client";
import { useEffect, useState } from "react";
import { loadDB, saveDB, type DB } from "@/lib/store";
import { WeatherCard } from "@/components/ui";

export default function Schedule() {
  const [db, setDb] = useState<DB | null>(null);
  useEffect(() => { setDb(loadDB()); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;
  const save = (next: DB) => { setDb(next); saveDB(next); };

  const cyclePhase = (pid: string, idx: number) => {
    save({ ...db, projects: db.projects.map(p => p.id !== pid ? p : { ...p, phases: p.phases.map((ph, i) => i !== idx ? ph : { ...ph, status: ph.status === "next" ? "now" : ph.status === "now" ? "done" : "next" }) }) });
  };

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">Schedule — Gantt Timelines</h1>
      <p className="text-[13px] text-slate-500">Phase plans for every project. Click a phase chip to change its status (Upcoming → In progress → Completed). Red line = today's progress.</p>
      <div className="mt-5"><WeatherCard /></div>
      <div className="mt-4 grid gap-4">
        {db.projects.map(p => (
          <div key={p.id} className="rounded-[16px] border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-[16px] font-extrabold">{p.name}</h3>
              <span className="text-[12px] text-slate-500">{p.startDate} → {p.endDate} · {p.progress}% complete</span>
            </div>
            <div className="mt-4 grid gap-3">
              {p.phases.map((ph, i) => (
                <div key={i} className="grid grid-cols-[110px_1fr_auto] items-center gap-3">
                  <span className="text-[12.5px] font-semibold">{ph.name}</span>
                  <div className="relative h-5 rounded-md bg-slate-100">
                    <div className="absolute top-[4px] h-3 rounded" style={{ left: `${ph.start}%`, width: `${ph.end - ph.start}%`, background: ph.status === "done" ? "#16a34a" : ph.status === "now" ? "linear-gradient(90deg,#f59e0b,#fbbf24)" : "#cbd5e1" }} />
                    <div className="absolute -top-[3px] bottom-[-3px] w-[2px] bg-red-500/70" style={{ left: `${p.progress}%` }} />
                  </div>
                  <button onClick={() => cyclePhase(p.id, i)} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${ph.status === "done" ? "bg-green-100 text-green-700" : ph.status === "now" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}>
                    {ph.status === "done" ? "Completed" : ph.status === "now" ? "In progress" : "Upcoming"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
