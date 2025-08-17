"use client"; import { signIn } from "next-auth/react"; import { useState } from "react";
export default function AdminLoginPage(){ const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [loading,setLoading]=useState(false);
  async function submit(e:React.FormEvent){ e.preventDefault(); setLoading(true); await signIn("credentials",{ email, password, redirect: true, callbackUrl: "/admin" }); setLoading(false); }
  return (<main className="container py-16 grid place-items-center"><form onSubmit={submit} className="card p-6 w-full max-w-sm"><h1 className="text-xl font-semibold mb-4">Admin Login</h1>
    <label className="label">Email</label><input className="input mt-1" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/>
    <label className="label mt-3">Password</label><input className="input mt-1" value={password} onChange={e=>setPassword(e.target.value)} type="password" required/>
    <button className="btn w-full mt-5" disabled={loading}>{loading?"Signing in...":"Sign in"}</button></form></main>); }
