"use client"; import { useState } from "react";
export default function CandidateLogin(){ const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [msg,setMsg]=useState("");
  async function submit(e:React.FormEvent){ e.preventDefault(); setMsg("Signing in..."); const res = await fetch("/api/candidate/login",{method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ email, password })}); if(res.ok){ location.href="/candidate/dashboard"; } else setMsg("Invalid credentials"); }
  return (<main className="container py-12 grid place-items-center"><form onSubmit={submit} className="card p-6 w-full max-w-sm"><h1 className="text-xl font-semibold mb-4">Candidate Login</h1>
    <div className="label">Email</div><input className="input mt-1" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/>
    <div className="label mt-3">Password</div><input className="input mt-1" value={password} onChange={e=>setPassword(e.target.value)} type="password" required/>
    <button className="btn w-full mt-5">Sign in</button><div className="text-sm text-neutral-600 mt-3">{msg}</div></form></main>); }
