"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo, Field, inputCls, btnAmber } from "@/components/ui";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const users = JSON.parse(localStorage.getItem("buildsync-users") || "[]");
      const u = users.find((x: any) => x.email === email && x.password === password);
      if (!u) { setMsg("Account not found. Please sign up first, or use the demo login below."); return; }
      localStorage.setItem("buildsync-user", JSON.stringify({ name: u.name, email: u.email, role: u.role }));
      router.push("/app");
    } catch { setMsg("Something went wrong. Try the demo login."); }
  };
  const demo = () => {
    localStorage.setItem("buildsync-user", JSON.stringify({ name: "Ayesha Madni", email: "demo@buildsync.ai", role: "Site Manager" }));
    router.push("/app");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy-900 p-10 text-white lg:flex">
        <Link href="/"><Logo /></Link>
        <div>
          <h1 className="font-display text-[40px] font-extrabold leading-tight">Every project.<br />Every rupee.<br /><span className="text-amber-light">Fully in sync.</span></h1>
          <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-slate-300">Projects, expenses, materials, workers and AI reports — one dashboard for your whole construction business.</p>
        </div>
        <p className="text-[12px] text-slate-400">© 2026 BuildSync AI · by Ayesha Madni</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-[400px]">
          <div className="mb-6 lg:hidden"><Logo light={false} /></div>
          <h2 className="font-display text-[26px] font-extrabold">Welcome back</h2>
          <p className="mt-1 text-[14px] text-slate-500">Log in to your BuildSync AI dashboard.</p>
          <div className="mt-6 grid gap-4">
            <Field label="Email"><input className={inputCls} type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" /></Field>
            <Field label="Password"><input className={inputCls} type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" /></Field>
          </div>
          {msg && <p className="mt-3 rounded-[10px] bg-red-50 px-3 py-2 text-[13px] text-red-600">{msg}</p>}
          <button className={`${btnAmber} mt-6 w-full justify-center py-3`} type="submit">Log in</button>
          <button type="button" onClick={demo} className="mt-3 w-full rounded-[10px] border border-slate-300 bg-white py-3 text-[14px] font-semibold text-slate-700">Continue with Demo Account</button>
          <p className="mt-5 text-center text-[13.5px] text-slate-500">New to BuildSync AI? <Link href="/signup" className="font-bold text-amber">Create account</Link></p>
        </form>
      </div>
    </div>
  );
}
