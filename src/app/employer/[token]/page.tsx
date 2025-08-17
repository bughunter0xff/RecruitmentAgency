import { prisma } from "@/lib/db";
export default async function EmployerPortal({ params }: { params: { token: string } }){
  const job = await prisma.job.findFirst({ where:{ shareToken: params.token } });
  if (!job) return <main className="container py-12"><div className="card p-6">Invalid or expired link.</div></main>;
  const apps = await prisma.application.findMany({ where:{ jobId: job.id, status: { in: ["Shortlisted","Interview","Offer","Placed"] } }, orderBy:{ createdAt:"desc" } });
  return (<main className="container py-12"><div className="mb-4"><h1 className="text-2xl font-bold">Shortlist – {job.title}</h1><div className="text-sm text-neutral-500">{job.company} · {job.location}</div></div>
    <div className="card p-0 overflow-x-auto"><table className="table w-full"><thead><tr><th>Candidate</th><th>Skills</th><th>Experience</th><th>City</th><th>Status</th><th>Resume</th></tr></thead>
      <tbody>{apps.map(a=>(<tr key={a.id}><td>{a.name}<div className="text-xs text-neutral-500">{a.email} · {a.phone}</div></td><td>{(a.skills||[]).join(", ")}</td><td>{a.experienceYears ?? "-"}</td><td>{a.city ?? "-"}</td><td><span className="badge">{a.status}</span></td><td>{a.resumeKey ? <a className="underline" href={a.resumeKey} target="_blank">Open</a> : "-"}</td></tr>))}
        {apps.length===0 && (<tr><td colSpan={6} className="py-10 text-center text-neutral-400">No shortlisted candidates yet.</td></tr>)}</tbody></table></div></main>); }
