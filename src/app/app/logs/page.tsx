"use client";
import { useEffect, useState } from "react";
import { loadDB, saveDB, uid, type DB } from "@/lib/store";
import { Field, inputCls, btnAmber } from "@/components/ui";

export default function Logs() {
  const [db, setDb] = useState<DB | null>(null);
  const [projectId, setProjectId] = useState("");
  const [author, setAuthor] = useState("");
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState("");
  useEffect(() => { const d = loadDB(); setDb(d); setProjectId(d.projects[0]?.id || ""); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;
  const save = (next: DB) => { setDb(next); saveDB(next); };

  const onPhoto = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 900 / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
        setPhoto(c.toDataURL("image/jpeg", 0.75));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(f);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    save({ ...db, logs: [{ id: uid(), projectId, author: author || "Site Team", note, date: new Date().toISOString().slice(0, 10), photo: photo || undefined }, ...db.logs] });
    setNote(""); setPhoto("");
  };
  const del = (id: string) => save({ ...db, logs: db.logs.filter(l => l.id !== id) });

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">Daily Logs</h1>
      <p className="text-[13px] text-slate-500">Field updates with photos — the same feed owners see in the Client Portal.</p>

      <form onSubmit={submit} className="mt-5 grid gap-3.5 rounded-[16px] border border-slate-200 bg-white p-5 sm:grid-cols-2">
        <Field label="Project"><select className={inputCls} value={projectId} onChange={e => setProjectId(e.target.value)}>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Your name / role"><input className={inputCls} value={author} onChange={e => setAuthor(e.target.value)} placeholder="e.g. Ahmed (Site Eng.)" /></Field>
        <div className="sm:col-span-2"><Field label="Today's update"><textarea className={inputCls} rows={3} required value={note} onChange={e => setNote(e.target.value)} placeholder="What was done today? Any issue, delivery or milestone?" /></Field></div>
        <Field label="Progress photo (optional)"><input className={inputCls} type="file" accept="image/*" onChange={e => onPhoto(e.target.files?.[0])} /></Field>
        <div className="flex items-end gap-3">
          {photo && <img src={photo} alt="" className="h-11 w-16 rounded-lg object-cover" />}
          <button className={`${btnAmber} flex-1 justify-center`} type="submit">+ Log Progress</button>
        </div>
      </form>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {db.logs.map(l => (
          <div key={l.id} className="overflow-hidden rounded-[16px] border border-slate-200 bg-white">
            {l.photo && <img src={l.photo} alt="" className="h-44 w-full object-cover" />}
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <b className="text-[13.5px]">{l.author}</b>
                <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10.5px] font-semibold text-amber">{db.projects.find(p => p.id === l.projectId)?.name}</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{l.note}</p>
              <div className="mt-2.5 flex items-center justify-between"><span className="text-[11px] text-slate-400">{l.date}</span><button className="text-[12px] font-semibold text-red-500" onClick={() => del(l.id)}>Delete</button></div>
            </div>
          </div>
        ))}
      </div>
      {!db.logs.length && <p className="mt-8 text-center text-slate-500">No logs yet — post today's first update above.</p>}
    </div>
  );
}
