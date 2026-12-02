"use client";
import { useEffect, useState } from "react";
import { loadDB, type DB } from "@/lib/store";
import { askAI } from "@/lib/ai";
import { inputCls, btnAmber } from "@/components/ui";

const TOOLS = [
  { id: "report", name: "AI Report Generator", desc: "Full progress report for a project", needsProject: true },
  { id: "expenses", name: "AI Expense Analyzer", desc: "Cost heads, anomalies, savings", needsProject: false },
  { id: "budget", name: "AI Budget Insights", desc: "Forecast + prioritized risks", needsProject: false },
  { id: "summarize", name: "AI Document Summarizer", desc: "Paste a contract / BOQ / minutes", needsText: true },
  { id: "risks", name: "AI Risk Alerts", desc: "High / Med / Low, ranked by impact", needsProject: false },
];

export default function AIAssistant() {
  const [db, setDb] = useState<DB | null>(null);
  const [tool, setTool] = useState("budget");
  const [projectId, setProjectId] = useState("");
  const [text, setText] = useState("");
  const [out, setOut] = useState("");
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { const d = loadDB(); setDb(d); setProjectId(d.projects[0]?.id || ""); }, []);
  if (!db) return <p className="text-slate-500">Loading…</p>;

  const run = async () => {
    setBusy(true);
    const input = tool === "report" ? projectId : tool === "summarize" ? text : "";
    const r = await askAI(tool, input, db);
    setOut(r.text); setLive(r.live); setBusy(false);
  };

  return (
    <div>
      <h1 className="font-display text-[22px] font-extrabold">AI Assistant</h1>
      <p className="text-[13px] text-slate-500">Five AI tools working on your real project data. Add a Gemini API key on Vercel to switch to live AI.</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map(t => (
          <button key={t.id} onClick={() => setTool(t.id)} className={`rounded-[14px] border p-4 text-left ${tool === t.id ? "border-amber bg-amber-50" : "border-slate-200 bg-white"}`}>
            <span className="rounded-full bg-navy-900 px-2 py-0.5 text-[9px] font-bold text-white">✦ AI</span>
            <b className="font-display mt-2 block text-[14.5px]">{t.name}</b>
            <span className="text-[12px] text-slate-500">{t.desc}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-[16px] border border-slate-200 bg-white p-5">
        {tool === "report" && (
          <select className={inputCls} value={projectId} onChange={e => setProjectId(e.target.value)}>{db.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
        )}
        {tool === "summarize" && (
          <textarea className={inputCls} rows={6} value={text} onChange={e => setText(e.target.value)} placeholder="Paste contract text, BOQ notes or meeting minutes here…" />
        )}
        {tool !== "report" && tool !== "summarize" && <p className="text-[13px] text-slate-500">Runs instantly on your current projects, expenses, materials and workers data.</p>}
        <button className={`${btnAmber} mt-4`} onClick={run} disabled={busy}>{busy ? "Analyzing…" : "✦ Run AI Tool"}</button>
        {out && (
          <div className="mt-4 rounded-[12px] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-4">
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${live ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>{live ? "LIVE GEMINI AI" : "AI ENGINE (DEMO MODE)"}</span>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-slate-700">{out}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
