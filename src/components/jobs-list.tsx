"use client"; import { useMemo, useState } from "react"; import type { Job } from "@prisma/client"; import ApplyDialog from "./modal-apply";
function timeAgo(dateISO: string){ const d = new Date(dateISO).getTime(); const diff = Date.now() - d; const days = Math.floor(diff/(1000*60*60*24)); if(days<=0){ const hours=Math.floor(diff/(1000*60*60)); if(hours<=0) return `${Math.floor(diff/60000)} min ago`; return `${hours} hr ago`; } return `${days} day${days>1?"s":""} ago`; }
export default function JobsList({ jobs }: { jobs: Job[] }){ const [q,setQ]=useState(""); const [city,setCity]=useState(""); const [type,setType]=useState(""); const [exp,setExp]=useState(""); const [open,setOpen]=useState<null|Job>(null);
  const results = useMemo(()=>jobs.filter(j=>{ const okQ=!q||j.title.toLowerCase().includes(q.toLowerCase())||j.company.toLowerCase().includes(q.toLowerCase())||j.tags.some(t=>t.toLowerCase().includes(q.toLowerCase())); const okCity=!city||j.location.toLowerCase().includes(city.toLowerCase()); const okType=!type||j.type===type; const okExp=!exp||j.experience.includes(exp); return okQ&&okCity&&okType&&okExp; }),[jobs,q,city,type,exp]);
  return (<div>
    <div className="card p-4 grid md:grid-cols-4 gap-3"><div className="md:col-span-2"><div className="label">Keyword</div><input className="input mt-1" placeholder="e.g. React, Node, HR" value={q} onChange={e=>setQ(e.target.value)} /></div>
      <div><div className="label">Location</div><input className="input mt-1" placeholder="City / Remote" value={city} onChange={e=>setCity(e.target.value)} /></div>
      <div><div className="label">Type</div><select className="input mt-1" value={type} onChange={e=>setType(e.target.value)}><option value="">Any</option><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></select></div></div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
      {results.map(job=>(<div key={job.id} className="card p-5 hover:shadow-lg transition"><div className="flex items-start justify-between gap-3"><div><div className="text-lg font-semibold">{job.title}</div><div className="mt-1 text-sm text-neutral-500">{job.company}</div></div><span className="badge">{job.type}</span></div>
        <div className="text-sm text-neutral-600 space-y-2 mt-3"><div>📍 {job.location}</div><div>🗓️ Posted {timeAgo(job.postedAt as unknown as string)}</div>{(job.minSalary||job.maxSalary)&&<div>💰 {job.currency} {job.minSalary??""} – {job.maxSalary??""}</div>}<div className="flex flex-wrap gap-2 pt-1">{job.tags.map(t=>(<span key={t} className="badge">{t}</span>))}</div></div>
        <div className="mt-4 flex justify-between"><button className="btn btn-secondary" onClick={()=>setOpen(job)}>Details</button><button className="btn" onClick={()=>setOpen(job)}>Apply</button></div></div>))}
      {results.length===0 && <div className="text-neutral-500">No jobs match your filters.</div>}
    </div>
    <ApplyDialog job={open} onClose={()=>setOpen(null)}/>
  </div>); }
