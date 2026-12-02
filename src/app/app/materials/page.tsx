"use client";
import { useEffect, useState } from "react";
import { loadDB, saveDB, uid, type DB, type Material } from "@/lib/store";
import { Field, inputCls, btnAmber } from "@/components/ui";

export default function Materials() {
  const [db, setDb] = useState<DB | null>(null);
  const [form, setForm] = useState<Material>({ id: "", name: "", unit: "bags", stock: 0, minStock: 0, inTransit: 0, supplier: "", projectId: "" });
  useEffect(() => { const d = loadDB(); setDb(d); setForm(f => ({ ...f, projectId: d.projects[0]?.id || "" })); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;
  const save = (next: DB) => { setDb(next); saveDB(next); };
  const submit = (e: React.FormEvent) => { e.preventDefault(); save({ ...db, materials: [...db.materials, { ...form, id: uid() }] }); setForm({ ...form, name: "", stock: 0, minStock: 0, inTransit: 0, supplier: "" }); };
  const adjust = (id: string, delta: number) => save({ ...db, materials: db.materials.map(m => m.id === id ? { ...m, stock: Math.max(0, m.stock + delta) } : m) });
  const receive = (id: string) => save({ ...db, materials: db.materials.map(m => m.id === id ? { ...m, stock: m.stock + m.inTransit, inTransit: 0 } : m) });
  const del = (id: string) => save({ ...db, materials: db.materials.filter(m => m.id !== id) });

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">Materials Inventory</h1>
      <p className="text-[13px] text-slate-500">Live stock per site, supplier deliveries in transit, and automatic low-stock warnings.</p>

      <form onSubmit={submit} className="mt-5 grid gap-3.5 rounded-[16px] border border-slate-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Material name"><input className={inputCls} required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Cement (bags)" /></Field>
        <Field label="Project"><select className={inputCls} value={form.projectId} onChange={e => setForm({ ...form, projectId: e.target.value })}>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Unit"><input className={inputCls} value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} placeholder="bags / tons / pcs / cft" /></Field>
        <Field label="Current stock"><input className={inputCls} type="number" min={0} value={form.stock || ""} onChange={e => setForm({ ...form, stock: +e.target.value })} /></Field>
        <Field label="Minimum stock (alert below)"><input className={inputCls} type="number" min={0} value={form.minStock || ""} onChange={e => setForm({ ...form, minStock: +e.target.value })} /></Field>
        <Field label="In transit (ordered)"><input className={inputCls} type="number" min={0} value={form.inTransit || ""} onChange={e => setForm({ ...form, inTransit: +e.target.value })} /></Field>
        <Field label="Supplier"><input className={inputCls} value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} placeholder="Supplier name" /></Field>
        <div className="flex items-end"><button className={`${btnAmber} w-full justify-center`} type="submit">Add Material</button></div>
      </form>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {db.materials.map(m => {
          const low = m.stock < m.minStock;
          const pct = m.minStock ? Math.min(100, (m.stock / (m.minStock * 2)) * 100) : 100;
          return (
            <div key={m.id} className={`rounded-[16px] border bg-white p-5 ${low ? "border-red-300" : "border-slate-200"}`}>
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="font-display text-[15px] font-extrabold">{m.name}</h3><p className="text-[12px] text-slate-500">{db.projects.find(p => p.id === m.projectId)?.name} · {m.supplier}</p></div>
                {low && <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-extrabold text-red-600">⚠ LOW STOCK</span>}
              </div>
              <div className="mt-3.5 flex items-baseline gap-2"><b className="font-display text-[24px] font-extrabold">{m.stock.toLocaleString()}</b><span className="text-[12px] text-slate-500">{m.unit} in stock · min {m.minStock.toLocaleString()}</span></div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: low ? "#dc2626" : "#16a34a" }} /></div>
              {m.inTransit > 0 && <p className="mt-2.5 text-[12px] font-semibold text-sky-600">🚚 {m.inTransit.toLocaleString()} {m.unit} in transit from {m.supplier}</p>}
              <div className="mt-3.5 flex flex-wrap gap-2">
                <button className="rounded-[9px] border border-slate-300 px-3 py-1.5 text-[12px] font-semibold" onClick={() => adjust(m.id, 100)}>+100</button>
                <button className="rounded-[9px] border border-slate-300 px-3 py-1.5 text-[12px] font-semibold" onClick={() => adjust(m.id, -100)}>−100 used</button>
                {m.inTransit > 0 && <button className="rounded-[9px] bg-navy-900 px-3 py-1.5 text-[12px] font-bold text-white" onClick={() => receive(m.id)}>Mark delivery received</button>}
                <button className="ml-auto text-[12px] font-semibold text-red-500" onClick={() => del(m.id)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
