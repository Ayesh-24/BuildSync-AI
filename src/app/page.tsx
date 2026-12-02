import Link from "next/link";
import { Logo } from "@/components/ui";

const FEATURES = [
  { t: "Gantt Scheduling", d: "Visual phase timelines with dependencies — see what must finish before the next trade starts.", n: true, icon: "M4 6h16M4 12h10M4 18h13" },
  { t: "Expense & Budget Tracking", d: "Every rupee against its project and category, with live budget-vs-actual and AI cost forecasting.", icon: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18" },
  { t: "Material Inventory", d: "Stock per site, supplier deliveries in transit, and low-stock alerts before work stops.", icon: "M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8" },
  { t: "Daily Logs & Photos", d: "Site teams log progress with photos from the field — owners see proof, not promises.", n: true, icon: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" },
  { t: "Weather Intelligence", d: "Live site forecasts inside the workflow — AI reschedules rain-sensitive work before it rains.", n: true, icon: "M17.5 19a4.5 4.5 0 1 0-.9-8.9 6 6 0 0 0-11.5 1.6A4 4 0 0 0 6 19h11.5Z" },
  { t: "AI Risk & Reports", d: "Prioritized risk alerts, delay prediction, document summaries and one-click progress reports.", icon: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" },
];

const PROBLEMS = [
  { n: "01", t: "Manual expense recording", d: "Site expenses written in notebooks get lost, delayed or duplicated — budgets stay invisible until it's too late." },
  { n: "02", t: "Material mismanagement", d: "No live inventory means stock-outs stop work, while over-ordering locks cash in unused material." },
  { n: "03", t: "Delayed project updates", d: "Owners learn about delays weeks later because progress lives in scattered chats and paper reports." },
];

export default function Landing() {
  return (
    <div>
      <nav className="sticky top-0 z-30 bg-navy-900/95 backdrop-blur">
        <div className="mx-auto flex h-[66px] max-w-[1180px] items-center justify-between px-5">
          <Link href="/"><Logo /></Link>
          <div className="hidden gap-7 md:flex">
            <a href="#features" className="text-[14px] font-medium text-slate-300 hover:text-white">Features</a>
            <a href="#problem" className="text-[14px] font-medium text-slate-300 hover:text-white">Problem</a>
            <a href="#flows" className="text-[14px] font-medium text-slate-300 hover:text-white">How it works</a>
            <a href="#ai" className="text-[14px] font-medium text-slate-300 hover:text-white">AI Tools</a>
          </div>
          <span className="flex gap-2.5">
            <Link href="/login" className="hidden rounded-[10px] border border-white/30 px-4 py-2.5 text-[13px] font-semibold text-white sm:inline-flex">Log in</Link>
            <Link href="/signup" className="rounded-[10px] bg-amber px-5 py-2.5 text-[14px] font-bold text-[#1a1205]">Get Started</Link>
          </span>
        </div>
      </nav>

      {/* HERO */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,.28)_0%,rgba(245,158,11,0)_70%)]" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 px-5 py-16 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] font-semibold tracking-[.1em] text-slate-200"><i className="h-[7px] w-[7px] rounded-full bg-amber" /> AI-POWERED CONSTRUCTION MANAGEMENT</span>
            <h1 className="font-display mt-5 text-[clamp(36px,5.5vw,56px)] font-extrabold leading-[1.04]">Every project.<br />Every rupee.<br /><span className="text-amber-light">Fully in sync.</span></h1>
            <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-slate-300">BuildSync AI helps construction companies manage projects, track expenses, monitor workers and materials, and generate smart progress reports — from one centralized dashboard.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/signup" className="rounded-[10px] bg-amber px-6 py-3 text-[14px] font-bold text-[#1a1205]">Start Free Trial</Link>
              <Link href="/app" className="rounded-[10px] border border-white/30 px-6 py-3 text-[14px] font-semibold text-white">View Live Demo</Link>
            </div>
            <div className="mt-9 flex gap-9">
              <div><b className="font-display block text-[22px] font-extrabold">120+</b><span className="text-[12px] text-slate-400">Projects tracked</span></div>
              <div><b className="font-display block text-[22px] font-extrabold">35%</b><span className="text-[12px] text-slate-400">Less budget leakage</span></div>
              <div><b className="font-display block text-[22px] font-extrabold">24/7</b><span className="text-[12px] text-slate-400">AI monitoring</span></div>
            </div>
          </div>
          {/* Mini dashboard preview */}
          <div className="overflow-hidden rounded-[18px] bg-white text-slate-900 shadow-[0_30px_80px_rgba(2,10,28,.5)]">
            <div className="grid grid-cols-[150px_1fr] max-sm:grid-cols-[52px_1fr]">
              <div className="bg-navy-900 p-3">
                <div className="pb-3"><span className="max-sm:hidden"><Logo size={26} /></span><img src="/logo.png" alt="" className="hidden h-[26px] w-[26px] rounded-md object-cover max-sm:block" /></div>
                {["Dashboard", "Projects", "Schedule", "Expenses", "Materials", "Workers", "Daily Logs", "AI Assistant"].map((x, i) => (
                  <div key={x} className={`mb-0.5 rounded-lg px-2.5 py-2 text-[12px] font-medium ${i === 0 ? "bg-amber/15 text-white" : "text-slate-400"}`}><span className="max-sm:hidden">{x}</span><span className="hidden max-sm:block">•</span></div>
                ))}
                <div className="mt-6 rounded-xl border border-sky-400/30 bg-[#152c4c] p-2.5 max-sm:hidden"><b className="text-[10px] text-white">☁ SITE WEATHER</b><div className="font-display text-[17px] font-extrabold text-sky-300">31°C</div><p className="text-[10px] leading-relaxed text-slate-400">Rain Thursday — AI moved the pour to Wednesday.</p></div>
              </div>
              <div className="bg-slate-50 p-4">
                <div className="flex items-center justify-between"><div><h3 className="font-display text-[16px] font-extrabold">Project Overview</h3><p className="text-[11px] text-slate-500">12 active sites</p></div><span className="grid h-8 w-8 place-items-center rounded-full bg-amber text-[11px] font-extrabold text-[#1a1205]">AM</span></div>
                <div className="mt-3 grid grid-cols-4 gap-2 max-sm:grid-cols-2">
                  {[["PROJECTS", "24"], ["BUDGET USED", "PKR 8.4 Cr"], ["WORKERS", "186"], ["LOW STOCK", "3"]].map(([l, v]) => (
                    <div key={l} className="rounded-xl border border-slate-200 bg-white p-2.5"><small className="text-[9px] font-semibold text-slate-500">{l}</small><b className="font-display block text-[15px] font-extrabold">{v}</b></div>
                  ))}
                </div>
                <div className="mt-2.5 rounded-xl border border-slate-200 bg-white p-3">
                  <b className="text-[12px]">Project Timeline — Al-Noor Plaza</b>
                  <div className="mt-2.5 grid gap-2">
                    {[["Foundation", "done", 2, 26], ["Structure", "now", 28, 36], ["Brickwork", "next", 58, 20], ["Finishing", "next", 78, 20]].map(([n, s, l, w]: any) => (
                      <div key={n} className="grid grid-cols-[76px_1fr] items-center gap-2"><span className="text-[10.5px] font-semibold">{n}</span><div className="relative h-3.5 rounded-md bg-slate-100"><div className="absolute top-[3px] h-2 rounded" style={{ left: `${l}%`, width: `${w}%`, background: s === "done" ? "#16a34a" : s === "now" ? "#f59e0b" : "#cbd5e1" }} /><div className="absolute -top-[2px] bottom-[-2px] w-[2px] bg-red-500/70" style={{ left: "58%" }} /></div></div>
                    ))}
                  </div>
                </div>
                <div className="mt-2.5 rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-3">
                  <span className="rounded-full bg-navy-900 px-2 py-0.5 text-[9px] font-bold text-white">✦ AI BUDGET INSIGHT</span>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-slate-600"><b className="text-navy-900">City Mall Extension</b> is spending 18% faster than planned — budget finishes <b>12 days early</b> at this pace.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PROBLEM */}
      <section id="problem" className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-[1180px] px-5">
          <span className="text-[11px] font-bold tracking-[.13em] text-amber">01 · THE PROBLEM</span>
          <h2 className="font-display mt-2.5 text-[clamp(27px,4.4vw,38px)] font-extrabold">Construction management is still manual.</h2>
          <p className="mt-3 max-w-[540px] text-[15px] leading-relaxed text-slate-300">Companies juggle multiple sites with registers, spreadsheets and phone calls — and money quietly leaks away.</p>
          <div className="mt-8 grid gap-3.5 md:grid-cols-3">
            {PROBLEMS.map(p => (
              <div key={p.n} className="rounded-[18px] border border-white/10 bg-white/5 p-6"><span className="font-display text-[14px] font-extrabold text-amber">{p.n}</span><h3 className="font-display mt-2 text-[16px] font-bold">{p.t}</h3><p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-300">{p.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-16">
        <div className="mx-auto max-w-[1180px] px-5">
          <span className="text-[11px] font-bold tracking-[.13em] text-amber">02 · THE SOLUTION</span>
          <h2 className="font-display mt-2.5 text-[clamp(27px,4.4vw,38px)] font-extrabold">One platform. Complete project control.</h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-slate-500">Everything a construction company runs on — projects, money, materials and people — in a single dashboard with AI watching over it.</p>
          <div className="mt-9 grid gap-3.5 md:grid-cols-3">
            {FEATURES.map(f => (
              <div key={f.t} className="rounded-[18px] border border-slate-200 bg-white p-6">
                {f.n && <span className="float-right rounded-full bg-navy-900 px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-white">NEW</span>}
                <span className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-amber-soft text-amber"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={f.icon} /></svg></span>
                <h3 className="font-display mt-3.5 text-[16px] font-bold">{f.t}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOWS */}
      <section id="flows" className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-[1180px] px-5">
          <span className="text-[11px] font-bold tracking-[.13em] text-amber">TWO FLOWS · ONE PLATFORM</span>
          <h2 className="font-display mt-2.5 text-[clamp(27px,4.4vw,38px)] font-extrabold">Managers get control. Workers get simplicity.</h2>
          <div className="mt-9 grid items-center gap-8 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-5">
              {[
                ["1", "Manager Dashboard (Web)", "Budgets, Gantt timelines, materials, workers, AI risk alerts and reports — full visibility across every site."],
                ["2", "Worker App (Mobile)", "Big buttons, minimal typing: today's tasks, one-tap progress logging with photos, attendance and weather alerts."],
                ["3", "Client Portal", "Owners follow their project with progress photos and milestone updates — trust without phone calls."],
              ].map(([n, t, d]) => (
                <div key={n} className="flex gap-3.5"><span className="font-display grid h-[38px] w-[38px] flex-none place-items-center rounded-[11px] border border-amber/40 bg-amber/15 text-[14px] font-extrabold text-amber-light">{n}</span><div><h3 className="font-display text-[16px] font-bold">{t}</h3><p className="mt-1 max-w-[460px] text-[13.5px] leading-relaxed text-slate-300">{d}</p></div></div>
              ))}
            </div>
            <div className="mx-auto w-[290px] rounded-[36px] bg-[#0a1526] p-[11px] shadow-[0_30px_70px_rgba(0,0,0,.5)]">
              <div className="overflow-hidden rounded-[27px] bg-slate-50 text-slate-900">
                <div className="bg-navy-900 p-4 text-white"><small className="text-[10px] font-semibold tracking-[.1em] text-slate-400">TODAY · AL-NOOR PLAZA</small><h4 className="font-display mt-0.5 text-[17px] font-bold">Assalam-o-Alaikum, Ahmed</h4><div className="mt-2.5 flex items-center gap-2.5 rounded-[11px] border border-sky-400/35 bg-sky-400/10 px-3 py-2"><b className="text-[13px] text-sky-300">31°C</b><p className="text-[10.5px] leading-snug text-slate-300">Rain Thursday — pour moved to Wednesday by AI.</p></div></div>
                <div className="p-3.5 pb-4">
                  <h5 className="text-[11px] font-bold tracking-[.08em] text-slate-500">TODAY'S TASKS</h5>
                  {[["3rd floor slab shuttering", "Completed 11:20 AM", true], ["Steel fixing — columns C4–C8", "Team of 6 · in progress", false], ["Receive cement delivery", "500 bags · expected 4 PM", false]].map(([t, s, done]: any) => (
                    <div key={t} className="mt-2 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5"><span className={`grid h-[21px] w-[21px] flex-none place-items-center rounded-md border-2 text-[12px] text-white ${done ? "border-green-600 bg-green-600" : "border-slate-300"}`}>{done ? "✓" : ""}</span><div><p className="text-[12.5px] font-semibold">{t}</p><span className="text-[10.5px] text-slate-500">{s}</span></div></div>
                  ))}
                  <Link href="/app/logs" className="mt-3.5 block rounded-xl bg-amber py-3 text-center text-[13.5px] font-extrabold text-[#1a1205]">+ Log Progress with Photo</Link>
                </div>
                <div className="flex justify-around border-t border-slate-200 bg-white px-1.5 py-2.5 pb-3">{["Tasks", "Log", "Photos", "Profile"].map((x, i) => <span key={x} className={`text-center text-[9.5px] font-semibold ${i === 0 ? "text-amber" : "text-slate-500"}`}>{x}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI */}
      <section id="ai" className="py-16">
        <div className="mx-auto max-w-[1180px] px-5">
          <span className="text-[11px] font-bold tracking-[.13em] text-amber">03 · AI FEATURES</span>
          <h2 className="font-display mt-2.5 text-[clamp(27px,4.4vw,38px)] font-extrabold">AI that sees problems before they cost money.</h2>
          <div className="mt-9 grid gap-3.5 md:grid-cols-3">
            {[
              ["AI Report Generator", "One-click professional progress reports for owners and banks — budget, phases, risks, recommendations."],
              ["AI Expense Analyzer", "Finds your biggest cost heads and unusual spending spikes across all projects."],
              ["AI Budget Insights", "Forecasts final cost and warns when spending runs ahead of progress."],
              ["AI Document Summarizer", "Contracts, BOQs and meeting notes summarized into amounts, dates and obligations."],
              ["AI Risk Alerts", "Prioritized High/Medium/Low alerts — budget burn, delivery delays, weather, low stock."],
              ["Smart Scheduling", "Weather-aware rescheduling suggestions so rain never surprises your pour plan."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[18px] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6"><span className="rounded-full bg-navy-900 px-2 py-0.5 text-[9px] font-bold text-white">✦ AI</span><h3 className="font-display mt-3 text-[16px] font-bold">{t}</h3><p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500">{d}</p></div>
            ))}
          </div>
          <div className="mt-12 rounded-[26px] bg-gradient-to-br from-amber to-amber-light p-10 text-center">
            <h2 className="font-display text-[clamp(26px,4.5vw,38px)] font-extrabold text-[#1a1205]">Build smarter. Finish on budget.</h2>
            <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#5b430a]">Join construction companies already running their sites on BuildSync AI.</p>
            <Link href="/signup" className="mt-6 inline-block rounded-[10px] bg-navy-900 px-7 py-3 text-[14px] font-bold text-white">Get Started Free</Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-7">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5">
          <p className="text-[13px] text-slate-500">© 2026 BuildSync AI — AI-Powered Construction Project Management · by Ayesha Madni</p>
          <p className="text-[13px] text-slate-500">React · Node.js · MongoDB-ready · Gemini AI</p>
        </div>
      </footer>
    </div>
  );
}
