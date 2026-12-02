"use client";
import { useEffect, useState } from "react";
import { loadDB, type DB } from "@/lib/store";
import { askAI } from "@/lib/ai";
import { Field, inputCls, btnAmber, btnGhost } from "@/components/ui";

export default function Reports() {
  const [db, setDb] = useState<DB | null>(null);
  const [projectId, setProjectId] = useState("");
  const [report, setReport] = useState("");
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { const d = loadDB(); setDb(d); setProjectId(d.projects[0]?.id || ""); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;

  const generate = async () => {
    setBusy(true);
    const r = await askAI("report", projectId, db);
    setReport(r.text); setLive(r.live); setBusy(false);
  };
  const download = () => {
    const blob = new Blob([report], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `buildsync-report-${db.projects.find(p => p.id === projectId)?.name || "project"}.txt`;
    a.click();
  };

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">AI Progress Reports</h1>
      <p className="text-[13px] text-slate-500">One-click professional reports for owners, banks and partners — generated from your live project data.</p>
      <div className="mt-5 flex flex-wrap items-end gap-3 rounded-[16px] border border-slate-200 bg-white p-5">
        <div className="min-w-[240px] flex-1"><Field label="Select project"><select className={inputCls} value={projectId} onChange={e => setProjectId(e.target.value)}>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name} — {p.client}</option>)}</select></Field></div>
        <button className={btnAmber} onClick={generate} disabled={busy}>{busy ? "Generating…" : "✦ Generate Report"}</button>
        {report && <button className={btnGhost} onClick={download}>Download .txt</button>}
      </div>
      {report && (
        <div className="mt-4 rounded-[16px] border border-amber-200 bg-white p-5">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${live ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>{live ? "LIVE GEMINI AI" : "AI ENGINE (DEMO MODE)"}</span>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-slate-700">{report}</pre>
        </div>
      )}
      {!report && <p className="mt-8 text-center text-slate-500">Choose a project and generate its report — budget, phases, resources, recent activity and AI assessment included.</p>}
    </div>
  );
}
