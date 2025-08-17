"use client"; import { useRef, useState } from "react";
export default function BiodataForm(){ const formRef=useRef<HTMLFormElement>(null); const [skills,setSkills]=useState<string[]>([]); const [skillInput,setSkillInput]=useState("");
  function addSkill(){ const v=skillInput.trim(); if(!v) return; if(!skills.includes(v)) setSkills([...skills,v]); setSkillInput(""); }
  async function submit(e:React.FormEvent){ e.preventDefault(); const fd = new FormData(formRef.current!); fd.set("skills", skills.join(",")); const res = await fetch("/api/applications",{ method:"POST", body: fd }); if(res.ok){ alert("Biodata submitted!"); formRef.current?.reset(); setSkills([]);} else alert("Failed to submit"); }
  return (<form ref={formRef} onSubmit={submit} className="card p-5 grid md:grid-cols-2 gap-4">
    <div><div className="label">Name *</div><input className="input mt-1" name="name" required/></div>
    <div><div className="label">Email *</div><input className="input mt-1" name="email" type="email" required/></div>
    <div><div className="label">Phone *</div><input className="input mt-1" name="phone" required/></div>
    <div><div className="label">City</div><input className="input mt-1" name="city"/></div>
    <div><div className="label">Experience (years)</div><input className="input mt-1" name="experienceYears" type="number" min={0}/></div>
    <div><div className="label">Education</div><input className="input mt-1" name="education"/></div>
    <div className="md:col-span-2"><div className="label">Skills *</div><div className="flex flex-wrap gap-2 mt-1">{skills.map((s,i)=>(<span key={i} className="badge">{s}</span>))}</div>
      <div className="mt-2 flex gap-2"><input className="input" value={skillInput} onChange={e=>setSkillInput(e.target.value)} placeholder="Add skill and press +"/><button type="button" className="btn btn-secondary" onClick={addSkill}>+</button></div></div>
    <div><div className="label">LinkedIn</div><input className="input mt-1" name="linkedin"/></div>
    <div><div className="label">Portfolio/GitHub</div><input className="input mt-1" name="github"/></div>
    <div className="md:col-span-2"><div className="label">Upload CV (PDF/DOC) *</div><input className="input mt-1" name="resume" type="file" accept=".pdf,.doc,.docx" required/></div>
    <div className="md:col-span-2"><div className="label">Cover Letter</div><textarea className="input mt-1" name="coverLetter" rows={4}></textarea></div>
    <div className="md:col-span-2 text-xs text-neutral-500 flex items-center gap-2"><input type="checkbox" required className="h-4 w-4"/> I consent to data processing for recruitment.</div>
    <div className="md:col-span-2 flex justify-end"><button className="btn">Submit Biodata</button></div>
  </form>); }
