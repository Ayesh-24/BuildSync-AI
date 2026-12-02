"use client";
import { useEffect, useState } from "react";
import { loadDB, saveDB, uid, pkrFull, type DB, type Worker } from "@/lib/store";
import { Field, inputCls, btnAmber } from "@/components/ui";

const ROLES = ["Site Engineer", "Foreman", "Mason", "Steel Fixer", "Electrician", "Plumber", "Carpenter", "Painter", "Labour", "Supervisor"];

export default function Workers() {
  const [db, setDb] = useState<DB | null>(null);
  const [form, setForm] = useState<Worker>({ id: "", name: "", role: "Labour", projectId: "", wagePerDay: 1500, presentToday: true, phone: "" });
  useEffect(() => { const d = loadDB(); setDb(d); setForm(f => ({ ...f, projectId: d.projects[0]?.id || "" })); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;
  const save = (next: DB) => { setDb(next); saveDB(next); };
  const submit = (e: React.FormEvent) => { e.preventDefault(); save({ ...db, workers: [...db.workers, { ...form, id: uid() }] }); setForm({ ...form, name: "", phone: "" }); };
  const toggle = (id: string) => save({ ...db, workers: db.workers.map(w => w.id === id ? { ...w, presentToday: !w.presentToday } : w) });
  const del = (id: string) => save({ ...db, workers: db.workers.filter(w => w.id !== id) });
  const present = db.workers.filter(w => w.presentToday);
  const dailyWage = present.reduce((s, w) => s + w.wagePerDay, 0);

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">Workers & Attendance</h1>
      <p className="text-[13px] text-slate-500">Tap attendance to mark present/absent. Today's wage bill updates live.</p>

      <div className="mt-5 grid grid-cols-3 gap-3 max-sm:grid-cols-1">
        <div className="rounded-[13px] border border-slate-200 bg-white p-4"><small className="text-[10px] font-semibold text-slate-500">TOTAL WORKERS</small><b className="font-display block text-[22px] font-extrabold">{db.workers.length}</b></div>
        <div className="rounded-[13px] border border-slate-200 bg-white p-4"><small className="text-[10px] font-semibold text-slate-500">PRESENT TODAY</small><b className="font-display block text-[22px] font-extrabold text-green-600">{present.length}</b></div>
        <div className="rounded-[13px] border border-slate-200 bg-white p-4"><small className="text-[10px] font-semibold text-slate-500">TODAY'S WAGE BILL</small><b className="font-display block text-[22px] font-extrabold">{pkrFull(dailyWage)}</b></div>
      </div>

      <form onSubmit={submit} className="mt-4 grid gap-3.5 rounded-[16px] border border-slate-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Worker name"><input className={inputCls} required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" /></Field>
        <Field label="Role"><select className={inputCls} value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>{ROLES.map(r => <option key={r}>{r}</option>)}</select></Field>
        <Field label="Project"><select className={inputCls} value={form.projectId} onChange={e => setForm({ ...form, projectId: e.target.value })}>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Daily wage (PKR)"><input className={inputCls} type="number" min={0} value={form.wagePerDay || ""} onChange={e => setForm({ ...form, wagePerDay: +e.target.value })} /></Field>
        <Field label="Phone"><input className={inputCls} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="03xx-xxxxxxx" /></Field>
        <div className="flex items-end"><button className={`${btnAmber} w-full justify-center`} type="submit">Add Worker</button></div>
      </form>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {db.workers.map(w => (
          <div key={w.id} className="flex items-center gap-3.5 rounded-[14px] border border-slate-200 bg-white p-4">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-navy-900 text-[13px] font-extrabold text-white">{w.name.split(" ").map(x => x[0]).slice(0, 2).join("")}</span>
            <div className="min-w-0 flex-1">
              <b className="block truncate text-[14px]">{w.name}</b>
              <span className="block text-[12px] text-slate-500">{w.role} · {db.projects.find(p => p.id === w.projectId)?.name}</span>
              <span className="block text-[11.5px] text-slate-400">{pkrFull(w.wagePerDay)}/day{w.phone ? ` · ${w.phone}` : ""}</span>
            </div>
            <button onClick={() => toggle(w.id)} className={`flex-none rounded-full px-3 py-1.5 text-[11px] font-extrabold ${w.presentToday ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>{w.presentToday ? "✓ Present" : "Absent"}</button>
            <button className="flex-none text-[12px] font-semibold text-red-500" onClick={() => del(w.id)}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
