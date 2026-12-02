"use client";
import { useEffect, useState } from "react";
import { Sidebar } from "@/components/ui";
import { loadDB } from "@/lib/store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [lowStock, setLowStock] = useState(0);
  useEffect(() => {
    const db = loadDB();
    setLowStock(db.materials.filter(m => m.stock < m.minStock).length);
  }, []);
  return (
    <div className="flex min-h-screen">
      <Sidebar lowStock={lowStock} />
      <main className="min-w-0 flex-1 p-5 max-md:p-4">{children}</main>
    </div>
  );
}
