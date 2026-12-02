"use client";
import type { DB, Project } from "./store";
import { pkr, pkrFull } from "./store";

// ---------- AI engine (demo mode: analyzes real app data; live Gemini via /api/ai when key is set) ----------

export type Risk = { severity: "HIGH" | "MED" | "LOW"; title: string; detail: string };

export function computeRisks(db: DB): Risk[] {
  const risks: Risk[] = [];
  for (const p of db.projects) {
    const usedPct = p.budget ? (p.spent / p.budget) * 100 : 0;
    if (usedPct > p.progress + 12) {
      risks.push({ severity: "HIGH", title: `${p.name}: budget burning faster than progress`, detail: `${usedPct.toFixed(0)}% budget used at only ${p.progress}% progress. At this pace the budget finishes early. Review major cost heads and consider shifting contingency.` });
    } else if (usedPct > p.progress + 5) {
      risks.push({ severity: "MED", title: `${p.name}: spending slightly ahead of progress`, detail: `${usedPct.toFixed(0)}% budget used vs ${p.progress}% progress. Monitor weekly to keep variance under control.` });
    }
    if (p.status === "Delayed") risks.push({ severity: "HIGH", title: `${p.name} is marked Delayed`, detail: "Schedule slippage detected. Re-sequence upcoming phases and confirm material deliveries." });
  }
  for (const m of db.materials) {
    if (m.stock < m.minStock && m.inTransit === 0) risks.push({ severity: "HIGH", title: `${m.name} below minimum stock`, detail: `Only ${m.stock.toLocaleString()} ${m.unit} left (minimum ${m.minStock.toLocaleString()}) and nothing in transit. Order now to avoid work stoppage.` });
    else if (m.stock < m.minStock) risks.push({ severity: "MED", title: `${m.name} low — delivery in transit`, detail: `${m.stock.toLocaleString()} ${m.unit} in stock, ${m.inTransit.toLocaleString()} ${m.unit} coming from ${m.supplier}.` });
  }
  const absent = db.workers.filter(w => !w.presentToday).length;
  if (absent >= 2) risks.push({ severity: "LOW", title: `${absent} workers absent today`, detail: "Attendance dip may slow today's planned tasks. Consider reallocating crews." });
  if (!risks.length) risks.push({ severity: "LOW", title: "All projects healthy", detail: "No budget, material or attendance risks detected right now." });
  const order = { HIGH: 0, MED: 1, LOW: 2 };
  return risks.sort((a, b) => order[a.severity] - order[b.severity]);
}

export function budgetInsight(db: DB): string {
  const worst = [...db.projects].sort((a, b) => (b.spent / b.budget - b.progress / 100) - (a.spent / a.budget - a.progress / 100))[0];
  if (!worst) return "No project data yet.";
  const usedPct = ((worst.spent / worst.budget) * 100).toFixed(0);
  const gap = Math.round((worst.spent / worst.budget) * 100 - worst.progress);
  if (gap > 5) return `${worst.name} has used ${usedPct}% of its budget at ${worst.progress}% progress — spending is ${gap}% ahead of work done. AI suggests reviewing the top expense categories and shifting contingency before the next phase.`;
  return `All projects are spending in line with progress. ${worst.name} is closest to its budget line at ${usedPct}% used vs ${worst.progress}% complete — keep weekly checks in place.`;
}

export function expenseAnalysis(db: DB): string {
  const byCat: Record<string, number> = {};
  let total = 0;
  for (const e of db.expenses) { byCat[e.category] = (byCat[e.category] || 0) + e.amount; total += e.amount; }
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const lines = top.map(([c, v]) => `• ${c}: ${pkrFull(v)} (${total ? ((v / total) * 100).toFixed(0) : 0}%)`).join("\n");
  const biggest = [...db.expenses].sort((a, b) => b.amount - a.amount)[0];
  return `Total recorded expenses: ${pkrFull(total)} across ${db.expenses.length} entries.\n\nCategory breakdown:\n${lines}\n\nLargest single expense: ${biggest ? `${biggest.description} — ${pkrFull(biggest.amount)} (${biggest.paidTo})` : "—"}.\n\nAI note: ${top[0] ? `${top[0][0]} is your biggest cost head. Bulk-rate negotiation or phased purchasing here gives the largest saving.` : "Add expenses to see analysis."}`;
}

export function projectReport(db: DB, p: Project): string {
  const exps = db.expenses.filter(e => e.projectId === p.id);
  const expTotal = exps.reduce((s, e) => s + e.amount, 0);
  const mats = db.materials.filter(m => m.projectId === p.id);
  const crew = db.workers.filter(w => w.projectId === p.id);
  const logs = db.logs.filter(l => l.projectId === p.id);
  const usedPct = p.budget ? ((p.spent / p.budget) * 100).toFixed(1) : "0";
  const phases = p.phases.map(ph => `• ${ph.name}: ${ph.status === "done" ? "Completed" : ph.status === "now" ? "In progress" : "Upcoming"}`).join("\n");
  const recent = logs.slice(0, 3).map(l => `• ${l.date} — ${l.note}`).join("\n") || "• No logs yet";
  return `PROJECT PROGRESS REPORT — ${p.name}
Client: ${p.client} · Location: ${p.location} · Type: ${p.type}
Status: ${p.status} · Overall progress: ${p.progress}%
Timeline: ${p.startDate} → ${p.endDate}

BUDGET
Total budget: ${pkrFull(p.budget)}
Spent so far: ${pkrFull(p.spent)} (${usedPct}%)
Remaining: ${pkrFull(p.budget - p.spent)}
Recorded expense entries: ${exps.length} (${pkr(expTotal)})

PHASES
${phases}

RESOURCES
Workers assigned: ${crew.length} (${crew.filter(w => w.presentToday).length} present today)
Materials tracked: ${mats.length}${mats.filter(m => m.stock < m.minStock).length ? ` · ⚠ ${mats.filter(m => m.stock < m.minStock).length} below minimum stock` : ""}

RECENT SITE ACTIVITY
${recent}

AI ASSESSMENT
${budgetInsight({ ...db, projects: [p] })}
Generated by BuildSync AI`;
}

export function summarizeText(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "Paste a document, contract note or meeting minutes to summarize.";
  const sentences = clean.split(/(?<=[.!?])\s+/).filter(s => s.length > 20);
  const scored = sentences.map(s => {
    const score = ["budget", "cost", "delay", "deadline", "payment", "material", "approve", "risk", "complete", "deliver", "rs", "pkr", "%"].reduce((acc, k) => acc + (s.toLowerCase().includes(k) ? 2 : 0), 0) + Math.min(s.length / 40, 3);
    return { s, score };
  }).sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 4).map(x => x.s);
  const words = clean.split(" ").length;
  return `Summary (${words} words → key points):\n\n${top.map(s => "• " + s).join("\n")}\n\nAI note: review amounts, dates and approval clauses in the original document before acting.`;
}

export async function askAI(tool: string, input: string, db: DB): Promise<{ text: string; live: boolean }> {
  // Try live Gemini via API route; fall back to demo engine
  try {
    const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tool, input }) });
    const j = await r.json();
    if (j.live && j.text) return { text: j.text, live: true };
  } catch {}
  switch (tool) {
    case "report": { const p = db.projects.find(x => x.id === input) || db.projects[0]; return { text: p ? projectReport(db, p) : "No projects yet.", live: false }; }
    case "expenses": return { text: expenseAnalysis(db), live: false };
    case "budget": return { text: budgetInsight(db) + "\n\n" + computeRisks(db).map(r => `[${r.severity}] ${r.title} — ${r.detail}`).join("\n\n"), live: false };
    case "summarize": return { text: summarizeText(input), live: false };
    case "risks": return { text: computeRisks(db).map(r => `[${r.severity}] ${r.title}\n${r.detail}`).join("\n\n"), live: false };
    default: return { text: budgetInsight(db), live: false };
  }
}
