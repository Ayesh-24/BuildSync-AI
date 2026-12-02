"use client";
import { useEffect, useState } from "react";
import { loadDB, saveDB, uid, pkr, pkrFull, type DB, type Project } from "@/lib/store";
import { Field, inputCls, btnAmber, btnGhost } from "@/components/ui";

const empty: Project = { id: "", name: "", client: "", location: "", type: "Residential", budget: 10000000, spent: 0, progress: 0, status: "On Track", startDate: "2026-12-01", endDate: "2027-12-01", phases: [ { name: "Foundation", start: 0, end: 20, status: "now" }, { name: "Structure", start: 20, end: 55, status: "next" }, { name: "Brickwork", start: 55, end: 78, status: "next" }, { name: "Finishing", start: 78, end: 100, status: "next" } ] };

export default function Projects() {
  const [db, setDb] = useState<DB | null>(null);
  const [form, setForm] = useState<Project>(empty);
  const [showForm, setShowForm] = useState(false);
  useEffect(() => { setDb(loadDB()); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;

  const save = (next: DB) => { setDb(next); saveDB(next); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.id) save({ ...db, projects: db.projects.map(p => p.id === form.id ? form : p) });
    else save({ ...db, projects: [...db.projects, { ...form, id: uid() }] });
    setForm(empty); setShowForm(false);
  };
  const del = (id: string) => save({ ...db, projects: db.projects.filter(p => p.id !== id) });
  const statusColor: Record<string, string> = { "On Track": "bg-green-100 text-green-700", "At Risk": "bg-amber-100 text-amber-700", "Delayed": "bg-red-100 text-red-600", "Completed": "bg-sky-100 text-sky-700" };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="font-display text-[22px] font-extrabold">Projects</h1><p className="text-[13px] text-slate-500">All construction sites in one place.</p></div>
        <button className={btnAmber} onClick={() => { setForm(empty); setShowForm(!showForm); }}>+ New Project</button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="mt-5 grid gap-4 rounded-[16px] border border-slate-200 bg-white p-5 sm:grid-cols-2">
          <Field label="Project name"><input className={inputCls} required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Al-Noor Plaza" /></Field>
          <Field label="Client"><input className={inputCls} required value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} placeholder="Client / developer name" /></Field>
          <Field label="Location"><input className={inputCls} required value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City" /></Field>
          <Field label="Type"><select className={inputCls} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Infrastructure</option></select></Field>
          <Field label="Total budget (PKR)"><input className={inputCls} type="number" required min={0} value={form.budget} onChange={e => setForm({ ...form, budget: +e.target.value })} /></Field>
          <Field label="Spent so far (PKR)"><input className={inputCls} type="number" min={0} value={form.spent} onChange={e => setForm({ ...form, spent: +e.target.value })} /></Field>
          <Field label="Progress (%)"><input className={inputCls} type="number" min={0} max={100} value={form.progress} onChange={e => setForm({ ...form, progress: +e.target.value })} /></Field>
          <Field label="Status"><select className={inputCls} value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Project["status"] })}><option>On Track</option><option>At Risk</option><option>Delayed</option><option>Completed</option></select></Field>
          <Field label="Start date"><input className={inputCls} type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} /></Field>
          <Field label="Target end date"><input className={inputCls} type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} /></Field>
          <div className="flex gap-2 sm:col-span-2"><button className={btnAmber} type="submit">{form.id ? "Save Changes" : "Add Project"}</button><button type="button" className={btnGhost} onClick={() => setShowForm(false)}>Cancel</button></div>
        </form>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {db.projects.map(p => {
          const usedPct = p.budget ? (p.spent / p.budget) * 100 : 0;
          return (
            <div key={p.id} className="rounded-[16px] border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="font-display text-[17px] font-extrabold">{p.name}</h3><p className="text-[12.5px] text-slate-500">{p.client} · {p.location} · {p.type}</p></div>
                <span className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${statusColor[p.status]}`}>{p.status}</span>
              </div>
              <div className="mt-4 flex justify-between text-[12px] font-semibold"><span>Progress</span><span>{p.progress}%</span></div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-amber to-amber-light" style={{ width: `${p.progress}%` }} /></div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-[10px] bg-slate-50 p-2.5"><small className="block text-[9.5px] font-semibold text-slate-500">BUDGET</small><b className="text-[13px]">{pkr(p.budget)}</b></div>
                <div className="rounded-[10px] bg-slate-50 p-2.5"><small className="block text-[9.5px] font-semibold text-slate-500">SPENT</small><b className="text-[13px]">{pkr(p.spent)}</b></div>
                <div className="rounded-[10px] bg-slate-50 p-2.5"><small className="block text-[9.5px] font-semibold text-slate-500">REMAINING</small><b className="text-[13px]">{pkr(p.budget - p.spent)}</b></div>
              </div>
              <p className="mt-3 text-[11.5px] text-slate-500">{usedPct.toFixed(0)}% budget used · {p.startDate} → {p.endDate} · {db.expenses.filter(e => e.projectId === p.id).length} expense entries</p>
              <div className="mt-3.5 flex gap-2">
                <button className={btnGhost} onClick={() => { setForm(p); setShowForm(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                <button className="rounded-[10px] border border-red-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-red-600" onClick={() => del(p.id)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>
      {!db.projects.length && <p className="mt-8 text-center text-slate-500">No projects yet — add your first project above.</p>}
    </div>
  );
}
