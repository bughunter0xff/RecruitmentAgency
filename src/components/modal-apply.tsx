"use client"; import { useEffect, useRef, useState } from "react";
export default function ApplyDialog({ job, onClose }:{ job:any, onClose:()=>void }){
  const [open,setOpen]=useState(false); const [skills,setSkills]=useState<string[]>([]); const [skillInput,setSkillInput]=useState(""); const formRef=useRef<HTMLFormElement>(null);
  useEffect(()=>{ setOpen(!!job); if(!job){ setSkills([]); setSkillInput(""); }},[job]);
  function addSkill(){ const v=skillInput.trim(); if(!v) return; if(!skills.includes(v)) setSkills([...skills,v]); setSkillInput(""); }
  async function submit(e:React.FormEvent){ e.preventDefault(); const fd = new FormData(formRef.current!); fd.set("skills", skills.join(",")); if(job) fd.set("jobId", job.id); const res = await fetch("/api/applications",{ method:"POST", body: fd }); if(res.ok){ alert("Application submitted!"); onClose(); } else alert("Failed to submit"); }
  if(!open) return null;
  return (<div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4" onClick={onClose}><div className="card w-full max-w-2xl p-5" onClick={e=>e.stopPropagation()}>
    <div className="flex items-center justify-between"><div className="text-xl font-semibold">Apply {job?`— ${job.title}`:""}</div><button onClick={onClose} className="text-neutral-500">✕</button></div>
    <form ref={formRef} onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-4">
      <div><div className="label">Name *</div><input className="input mt-1" name="name" required/></div>
      <div><div className="label">Email *</div><input className="input mt-1" name="email" type="email" required/></div>
      <div><div className="label">Phone *</div><input className="input mt-1" name="phone" required/></div>
      <div><div className="label">City</div><input className="input mt-1" name="city"/></div>
      <div><div className="label">Experience (years)</div><input className="input mt-1" name="experienceYears" type="number" min={0}/></div>
      <div><div className="label">Education</div><input className="input mt-1" name="education"/></div>
      <div className="md:col-span-2"><div className="label">Skills *</div><div className="flex flex-wrap gap-2 mt-1">{skills.map((s,i)=>(<span key={i} className="badge">{s}</span>))}</div>
        <div className="mt-2 flex gap-2"><input className="input" value={skillInput} onChange={e=>setSkillInput(e.target.value)} placeholder="Add skill and press +"/><button type="button" className="btn btn-secondary" onClick={addSkill}>+</button></div></div>
      <div><div className="label">Current CTC</div><input className="input mt-1" name="currentCTC"/></div>
      <div><div className="label">Expected CTC</div><input className="input mt-1" name="expectedCTC"/></div>
      <div><div className="label">Notice Period</div><input className="input mt-1" name="noticePeriod"/></div>
      <div><div className="label">LinkedIn</div><input className="input mt-1" name="linkedin"/></div>
      <div><div className="label">GitHub/Portfolio</div><input className="input mt-1" name="github"/></div>
      <div className="md:col-span-2"><div className="label">Cover Letter</div><textarea className="input mt-1" name="coverLetter" rows={4}></textarea></div>
      <div className="md:col-span-2"><div className="label">Upload CV (PDF/DOC) *</div><input className="input mt-1" name="resume" type="file" accept=".pdf,.doc,.docx" required/><p className="text-xs text-neutral-500 mt-1">Max size 5MB. By submitting, you consent to data processing.</p></div>
      <div className="md:col-span-2 flex justify-end gap-2"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn" type="submit">Submit Application</button></div>
    </form></div></div>); }
