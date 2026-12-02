"use client";
import { useEffect, useState } from "react";
import { loadDB, pkr, type DB } from "@/lib/store";

export default function Portal() {
  const [db, setDb] = useState<DB | null>(null);
  const [projectId, setProjectId] = useState("");
  useEffect(() => { const d = loadDB(); setDb(d); setProjectId(d.projects[0]?.id || ""); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;
  const p = db.projects.find(x => x.id === projectId) || db.projects[0];
  const logs = p ? db.logs.filter(l => l.projectId === p.id) : [];

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">Client Portal</h1>
      <p className="text-[13px] text-slate-500">What your client sees: progress, milestones and photo updates — no phone calls needed. (Demo preview)</p>
      <select className="mt-4 w-full max-w-[320px] rounded-[10px] border border-slate-300 bg-white px-3 py-2.5 text-[14px]" value={projectId} onChange={e => setProjectId(e.target.value)}>
        {db.projects.map(x => <option key={x.id} value={x.id}>{x.name} — {x.client}</option>)}
      </select>

      {p && (
        <div className="mt-4 overflow-hidden rounded-[18px] border border-slate-200 bg-white">
          <div className="bg-navy-900 p-6 text-white">
            <small className="text-[10px] font-semibold tracking-[.12em] text-slate-400">CLIENT VIEW · {p.client.toUpperCase()}</small>
            <h2 className="font-display mt-1 text-[24px] font-extrabold">{p.name}</h2>
            <p className="text-[13px] text-slate-300">{p.location} · {p.type} · Target completion {p.endDate}</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-amber to-amber-light" style={{ width: `${p.progress}%` }} /></div>
              <b className="font-display text-[18px]">{p.progress}%</b>
            </div>
            <p className="mt-1.5 text-[12px] text-slate-400">Status: {p.status} · Budget {pkr(p.budget)} · Spent {pkr(p.spent)}</p>
          </div>
          <div className="p-5">
            <h4 className="text-[13px] font-bold">Milestones</h4>
            <div className="mt-3 grid gap-2">
              {p.phases.map((ph, i) => (
                <div key={i} className="flex items-center gap-3 rounded-[10px] bg-slate-50 px-3.5 py-2.5">
                  <span className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-bold text-white ${ph.status === "done" ? "bg-green-600" : ph.status === "now" ? "bg-amber" : "bg-slate-300"}`}>{ph.status === "done" ? "✓" : i + 1}</span>
                  <span className="text-[13.5px] font-semibold">{ph.name}</span>
                  <span className="ml-auto text-[11px] font-semibold text-slate-500">{ph.status === "done" ? "Completed" : ph.status === "now" ? "In progress" : "Upcoming"}</span>
                </div>
              ))}
            </div>
            <h4 className="mt-5 text-[13px] font-bold">Latest Updates from Site</h4>
            <div className="mt-3 grid gap-3">
              {logs.map(l => (
                <div key={l.id} className="overflow-hidden rounded-[12px] border border-slate-100">
                  {l.photo && <img src={l.photo} alt="" className="h-40 w-full object-cover" />}
                  <div className="p-3.5"><p className="text-[13px] leading-relaxed text-slate-600">{l.note}</p><span className="text-[11px] text-slate-400">{l.date} · {l.author}</span></div>
                </div>
              ))}
              {!logs.length && <p className="text-[13px] text-slate-500">No updates posted yet for this project.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
