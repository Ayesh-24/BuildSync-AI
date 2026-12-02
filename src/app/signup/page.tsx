"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo, Field, inputCls, btnAmber } from "@/components/ui";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Site Manager");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const users = JSON.parse(localStorage.getItem("buildsync-users") || "[]");
      if (users.some((x: any) => x.email === email)) { setMsg("This email is already registered. Please log in."); return; }
      users.push({ name, email, password, role });
      localStorage.setItem("buildsync-users", JSON.stringify(users));
      localStorage.setItem("buildsync-user", JSON.stringify({ name, email, role }));
      router.push("/app");
    } catch { setMsg("Something went wrong. Please try again."); }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy-900 p-10 text-white lg:flex">
        <Link href="/"><Logo /></Link>
        <div>
          <h1 className="font-display text-[40px] font-extrabold leading-tight">Start building<br /><span className="text-amber-light">smarter today.</span></h1>
          <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-slate-300">Free to start. Set up your first project in minutes and let AI watch your budget, materials and timelines.</p>
        </div>
        <p className="text-[12px] text-slate-400">© 2026 BuildSync AI · by Ayesha Madni</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-[400px]">
          <div className="mb-6 lg:hidden"><Logo light={false} /></div>
          <h2 className="font-display text-[26px] font-extrabold">Create your account</h2>
          <p className="mt-1 text-[14px] text-slate-500">Free plan · no card required.</p>
          <div className="mt-6 grid gap-4">
            <Field label="Full name"><input className={inputCls} required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></Field>
            <Field label="Email"><input className={inputCls} type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" /></Field>
            <Field label="Password"><input className={inputCls} type="password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 6 characters" /></Field>
            <Field label="Your role">
              <select className={inputCls} value={role} onChange={e => setRole(e.target.value)}>
                <option>Site Manager</option><option>Project Manager</option><option>Contractor / Owner</option><option>Site Engineer</option><option>Client</option>
              </select>
            </Field>
          </div>
          {msg && <p className="mt-3 rounded-[10px] bg-red-50 px-3 py-2 text-[13px] text-red-600">{msg}</p>}
          <button className={`${btnAmber} mt-6 w-full justify-center py-3`} type="submit">Create Account</button>
          <p className="mt-5 text-center text-[13.5px] text-slate-500">Already have an account? <Link href="/login" className="font-bold text-amber">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}
