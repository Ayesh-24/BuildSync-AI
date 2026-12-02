import { NextResponse } from "next/server";
import { getDb, mongoConfigured } from "@/lib/mongo";

export const dynamic = "force-dynamic";

const COLLECTIONS = ["projects", "expenses", "materials", "workers", "logs"] as const;

export async function GET() {
  if (!mongoConfigured()) return NextResponse.json({ live: false, reason: "no_uri" });
  try {
    const db = await getDb();
    const out: Record<string, unknown[]> = {};
    let total = 0;
    for (const c of COLLECTIONS) {
      const docs = await db.collection(c).find({}).toArray();
      total += docs.length;
      out[c] = docs.map(({ _id, ...rest }) => rest);
    }
    return NextResponse.json({ live: true, empty: total === 0, db: out });
  } catch {
    return NextResponse.json({ live: false, reason: "db_error" });
  }
}

export async function PUT(req: Request) {
  if (!mongoConfigured()) return NextResponse.json({ live: false, reason: "no_uri" });
  try {
    const body = await req.json();
    const db = await getDb();
    for (const c of COLLECTIONS) {
      const arr = Array.isArray(body?.[c]) ? body[c] : [];
      const col = db.collection(c);
      await col.deleteMany({});
      if (arr.length) await col.insertMany(arr.map((d: any) => ({ ...d, _id: d.id || undefined })));
    }
    return NextResponse.json({ live: true, saved: true });
  } catch {
    return NextResponse.json({ live: false, reason: "db_error" });
  }
}
