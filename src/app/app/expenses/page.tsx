"use client";
import { useEffect, useMemo, useState } from "react";
import { loadDB, saveDB, uid, pkr, pkrFull, type DB, type Expense } from "@/lib/store";
import { expenseAnalysis } from "@/lib/ai";
import { Field, inputCls, btnAmber, btnGhost, Bars } from "@/components/ui";

const CATS = ["Materials", "Labour", "Equipment", "Transport", "Finishing", "Other"];

export default function Expenses() {
  const [db, setDb] = useState<DB | null>(null);
  const [form, setForm] = useState<Expense>({ id: "", projectId: "", category: "Materials", description: "", amount: 0, date: "2026-12-02", paidTo: "" });
  const [filter, setFilter] = useState("all");
  const [analysis, setAnalysis] = useState("");
  useEffect(() => { const d = loadDB(); setDb(d); setForm(f => ({ ...f, projectId: d.projects[0]?.id || "" })); }, []);
  const catData = useMemo(() => {
    if (!db) return [];
    const by: Record<string, number> = {};
    db.expenses.forEach(e => { by[e.category] = (by[e.category] || 0) + e.amount; });
    return CATS.map(c => ({ label: c.slice(0, 4), value: by[c] || 0 }));
  }, [db]);
  if (!db) return <p className="text-slate-500">Loading…</p>;
  const save = (next: DB) => { setDb(next); saveDB(next); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    save({ ...db, expenses: [{ ...form, id: uid() }, ...db.expenses], projects: db.projects.map(p => p.id === form.projectId ? { ...p, spent: p.spent + form.amount } : p) });
    setForm({ ...form, description: "", amount: 0, paidTo: "" });
  };
  const del = (id: string) => {
    const ex = db.expenses.find(x => x.id === id);
    save({ ...db, expenses: db.expenses.filter(x => x.id !== id), projects: db.projects.map(p => ex && p.id === ex.projectId ? { ...p, spent: Math.max(0, p.spent - ex.amount) } : p) });
  };
  const list = db.expenses.filter(e => filter === "all" || e.projectId === filter);
  const total = list.reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">Expenses & Budget</h1>
      <p className="text-[13px] text-slate-500">Every rupee tracked against its project. Adding an expense updates the project budget automatically.</p>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_360px]">
        <form onSubmit={submit} className="grid gap-3.5 self-start rounded-[16px] border border-slate-200 bg-white p-5 sm:grid-cols-2">
          <Field label="Project"><select className={inputCls} value={form.projectId} onChange={e => setForm({ ...form, projectId: e.target.value })}>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
          <Field label="Category"><select className={inputCls} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{CATS.map(c => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Description"><input className={inputCls} required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="e.g. Cement — 500 bags" /></Field>
          <Field label="Amount (PKR)"><input className={inputCls} type="number" required min={1} value={form.amount || ""} onChange={e => setForm({ ...form, amount: +e.target.value })} placeholder="0" /></Field>
          <Field label="Paid to"><input className={inputCls} value={form.paidTo} onChange={e => setForm({ ...form, paidTo: e.target.value })} placeholder="Supplier / payroll" /></Field>
          <Field label="Date"><input className={inputCls} type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></Field>
          <button className={`${btnAmber} justify-center sm:col-span-2`} type="submit">Add Expense</button>
        </form>

        <div className="rounded-[16px] border border-slate-200 bg-white p-5">
          <h4 className="text-[13px] font-bold">Spending by Category</h4>
          <Bars data={catData} />
          <button className={`${btnGhost} mt-6 w-full justify-center`} onClick={() => setAnalysis(expenseAnalysis(db))}>✦ AI Expense Analysis</button>
          {analysis && <pre className="mt-3 whitespace-pre-wrap rounded-[10px] bg-amber-50 p-3 text-[12px] leading-relaxed text-slate-700">{analysis}</pre>}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <select className={`${inputCls} max-w-[240px]`} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All projects</option>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <span className="text-[13px] font-semibold text-slate-600">{list.length} entries · Total {pkrFull(total)}</span>
      </div>

      <div className="mt-3 overflow-x-auto rounded-[16px] border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-[13px]">
          <thead><tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400"><th className="px-4 py-3">Date</th><th className="px-4 py-3">Project</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Description</th><th className="px-4 py-3">Paid to</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3" /></tr></thead>
          <tbody>
            {list.map(e => (
              <tr key={e.id} className="border-b border-slate-50 hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{e.date}</td>
                <td className="px-4 py-3 font-semibold">{db.projects.find(p => p.id === e.projectId)?.name || "—"}</td>
                <td className="px-4 py-3"><span className="rounded-full bg-amber-soft px-2 py-0.5 text-[11px] font-semibold text-amber">{e.category}</span></td>
                <td className="px-4 py-3">{e.description}</td>
                <td className="px-4 py-3 text-slate-500">{e.paidTo}</td>
                <td className="px-4 py-3 text-right font-bold">{pkr(e.amount)}</td>
                <td className="px-4 py-3 text-right"><button className="text-[12px] font-semibold text-red-500" onClick={() => del(e.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="p-6 text-center text-slate-500">No expenses for this filter yet.</p>}
      </div>
    </div>
  );
}
