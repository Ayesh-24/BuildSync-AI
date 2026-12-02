"use client";

// BuildSync AI — local data store (demo data labelled; swap with API later)

export type Phase = { name: string; start: number; end: number; status: "done" | "now" | "next" };
export type Project = {
  id: string; name: string; client: string; location: string; type: string;
  budget: number; spent: number; progress: number; status: "On Track" | "At Risk" | "Delayed" | "Completed";
  startDate: string; endDate: string; phases: Phase[];
};
export type Expense = { id: string; projectId: string; category: string; description: string; amount: number; date: string; paidTo: string };
export type Material = { id: string; name: string; unit: string; stock: number; minStock: number; inTransit: number; supplier: string; projectId: string };
export type Worker = { id: string; name: string; role: string; projectId: string; wagePerDay: number; presentToday: boolean; phone: string };
export type DailyLog = { id: string; projectId: string; author: string; note: string; date: string; photo?: string };
export type User = { name: string; email: string; role: string };

export type DB = { projects: Project[]; expenses: Expense[]; materials: Material[]; workers: Worker[]; logs: DailyLog[]; user: User | null };

const KEY = "buildsync-db-v1";

export const seedDB: DB = {
  user: null,
  projects: [
    { id: "p1", name: "Al-Noor Plaza", client: "Al-Noor Developers", location: "Lahore", type: "Commercial", budget: 45000000, spent: 27900000, progress: 62, status: "On Track", startDate: "2026-01-15", endDate: "2026-10-30",
      phases: [ { name: "Foundation", start: 0, end: 18, status: "done" }, { name: "Structure", start: 18, end: 55, status: "now" }, { name: "Brickwork", start: 55, end: 75, status: "next" }, { name: "Finishing", start: 75, end: 100, status: "next" } ] },
    { id: "p2", name: "City Mall Extension", client: "City Retail Group", location: "Karachi", type: "Commercial", budget: 68000000, spent: 49640000, progress: 54, status: "At Risk", startDate: "2025-11-01", endDate: "2026-09-15",
      phases: [ { name: "Foundation", start: 0, end: 15, status: "done" }, { name: "Structure", start: 15, end: 60, status: "now" }, { name: "MEP Works", start: 60, end: 80, status: "next" }, { name: "Finishing", start: 80, end: 100, status: "next" } ] },
    { id: "p3", name: "Green Valley Homes", client: "Green Valley Housing", location: "Islamabad", type: "Residential", budget: 32000000, spent: 9920000, progress: 31, status: "On Track", startDate: "2026-03-01", endDate: "2027-02-28",
      phases: [ { name: "Foundation", start: 0, end: 20, status: "now" }, { name: "Structure", start: 20, end: 55, status: "next" }, { name: "Brickwork", start: 55, end: 78, status: "next" }, { name: "Finishing", start: 78, end: 100, status: "next" } ] },
    { id: "p4", name: "Sunrise Apartments", client: "Sunrise Builders", location: "Faisalabad", type: "Residential", budget: 26000000, spent: 23400000, progress: 90, status: "On Track", startDate: "2025-06-01", endDate: "2026-05-31",
      phases: [ { name: "Foundation", start: 0, end: 15, status: "done" }, { name: "Structure", start: 15, end: 50, status: "done" }, { name: "Brickwork", start: 50, end: 75, status: "done" }, { name: "Finishing", start: 75, end: 100, status: "now" } ] },
  ],
  expenses: [
    { id: "e1", projectId: "p1", category: "Materials", description: "Cement — 800 bags", amount: 1120000, date: "2026-11-28", paidTo: "Lucky Cement Distributor" },
    { id: "e2", projectId: "p1", category: "Labour", description: "Weekly wages — structure team", amount: 845000, date: "2026-11-29", paidTo: "Site payroll" },
    { id: "e3", projectId: "p2", category: "Materials", description: "Steel rebar — 12 tons", amount: 3240000, date: "2026-11-25", paidTo: "Amreli Steels" },
    { id: "e4", projectId: "p2", category: "Equipment", description: "Crane rental — November", amount: 650000, date: "2026-11-20", paidTo: "HeavyLift Rentals" },
    { id: "e5", projectId: "p3", category: "Materials", description: "Bricks — 40,000", amount: 720000, date: "2026-11-27", paidTo: "Pak Bricks Co." },
    { id: "e6", projectId: "p3", category: "Labour", description: "Foundation crew wages", amount: 390000, date: "2026-11-26", paidTo: "Site payroll" },
    { id: "e7", projectId: "p4", category: "Finishing", description: "Tiles & sanitary fittings", amount: 1850000, date: "2026-11-22", paidTo: "Master Tiles" },
    { id: "e8", projectId: "p1", category: "Transport", description: "Material transport — 6 trips", amount: 180000, date: "2026-11-30", paidTo: "City Logistics" },
  ],
  materials: [
    { id: "m1", name: "Cement (bags)", unit: "bags", stock: 420, minStock: 500, inTransit: 800, supplier: "Lucky Cement", projectId: "p1" },
    { id: "m2", name: "Steel Rebar (tons)", unit: "tons", stock: 8, minStock: 10, inTransit: 12, supplier: "Amreli Steels", projectId: "p2" },
    { id: "m3", name: "Bricks (pcs)", unit: "pcs", stock: 26000, minStock: 20000, inTransit: 0, supplier: "Pak Bricks Co.", projectId: "p3" },
    { id: "m4", name: "Sand (cft)", unit: "cft", stock: 5400, minStock: 3000, inTransit: 2000, supplier: "Ravi Sand Suppliers", projectId: "p1" },
    { id: "m5", name: "Crush / Aggregate (cft)", unit: "cft", stock: 1800, minStock: 2500, inTransit: 0, supplier: "Margalla Crush", projectId: "p3" },
    { id: "m6", name: "Tiles (sq ft)", unit: "sq ft", stock: 9200, minStock: 4000, inTransit: 0, supplier: "Master Tiles", projectId: "p4" },
  ],
  workers: [
    { id: "w1", name: "Muhammad Ahmed", role: "Site Engineer", projectId: "p1", wagePerDay: 4500, presentToday: true, phone: "0300-1234567" },
    { id: "w2", name: "Ali Raza", role: "Foreman", projectId: "p1", wagePerDay: 3000, presentToday: true, phone: "0321-7654321" },
    { id: "w3", name: "Bilal Hussain", role: "Mason", projectId: "p1", wagePerDay: 2200, presentToday: true, phone: "0333-1122334" },
    { id: "w4", name: "Usman Tariq", role: "Steel Fixer", projectId: "p2", wagePerDay: 2400, presentToday: false, phone: "0345-5566778" },
    { id: "w5", name: "Hassan Javed", role: "Electrician", projectId: "p2", wagePerDay: 2600, presentToday: true, phone: "0301-9988776" },
    { id: "w6", name: "Imran Sheikh", role: "Plumber", projectId: "p4", wagePerDay: 2300, presentToday: true, phone: "0322-4433221" },
    { id: "w7", name: "Shahid Mehmood", role: "Labour", projectId: "p3", wagePerDay: 1500, presentToday: true, phone: "0334-6677889" },
    { id: "w8", name: "Adnan Akhtar", role: "Labour", projectId: "p3", wagePerDay: 1500, presentToday: false, phone: "0305-2211334" },
  ],
  logs: [
    { id: "l1", projectId: "p1", author: "Muhammad Ahmed (Site Eng.)", note: "3rd floor slab shuttering completed. Steel fixing for columns C4–C8 in progress. 6 progress photos uploaded.", date: "2026-12-02" },
    { id: "l2", projectId: "p3", author: "Shahid Mehmood", note: "500 bags cement delivered and verified at store. Foundation excavation 80% done.", date: "2026-12-02" },
    { id: "l3", projectId: "p2", author: "Hassan Javed", note: "Electrical conduits installed on ground floor. Waiting for steel delivery (expected in 4 days).", date: "2026-12-01" },
    { id: "l4", projectId: "p4", author: "Imran Sheikh", note: "Bathroom plumbing rough-in complete on 2nd floor. Tile work starts tomorrow.", date: "2026-12-01" },
  ],
};

export function loadDB(): DB {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...seedDB, ...JSON.parse(raw) };
  } catch {}
  return seedDB;
}
export function saveDB(db: DB) {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {}
  // Persist to MongoDB when connected (debounced, fire-and-forget)
  if (typeof window !== "undefined" && (window as any).__buildsyncLive) {
    const w = window as any;
    clearTimeout(w.__buildsyncSaveTimer);
    w.__buildsyncSaveTimer = setTimeout(() => {
      fetch("/api/db", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projects: db.projects, expenses: db.expenses, materials: db.materials, workers: db.workers, logs: db.logs }) }).catch(() => {});
    }, 600);
  }
}

// On first load: if MongoDB is connected, pull server data into localStorage (server = source of truth).
// If the server database is empty, seed it with the demo data.
export async function initServerSync(): Promise<boolean> {
  try {
    if (sessionStorage.getItem("buildsync-synced")) { (window as any).__buildsyncLive = sessionStorage.getItem("buildsync-live") === "1"; return false; }
    const r = await fetch("/api/db");
    const j = await r.json();
    sessionStorage.setItem("buildsync-synced", "1");
    if (!j.live) { sessionStorage.setItem("buildsync-live", "0"); return false; }
    sessionStorage.setItem("buildsync-live", "1");
    (window as any).__buildsyncLive = true;
    if (j.empty) {
      const local = loadDB();
      await fetch("/api/db", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projects: local.projects, expenses: local.expenses, materials: local.materials, workers: local.workers, logs: local.logs }) });
      return false;
    }
    const current = loadDB();
    saveDB({ ...current, ...j.db });
    return true; // caller should reload so pages pick up server data
  } catch { return false; }
}
export function resetDB(): DB {
  try { localStorage.removeItem(KEY); } catch {}
  return seedDB;
}
export const uid = () => Math.random().toString(36).slice(2, 9);
export const pkr = (n: number) => {
  if (n >= 10000000) return "PKR " + (n / 10000000).toFixed(2).replace(/\.?0+$/, "") + " Cr";
  if (n >= 100000) return "PKR " + (n / 100000).toFixed(1).replace(/\.0$/, "") + " Lac";
  if (n >= 1000) return "PKR " + Math.round(n / 1000) + "k";
  return "PKR " + n;
};
export const pkrFull = (n: number) => "Rs. " + n.toLocaleString("en-PK");
