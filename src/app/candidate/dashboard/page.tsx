import { cookies } from "next/headers"; import { prisma } from "@/lib/db";
export default async function CandidateDashboard(){ const email = cookies().get("cand_email")?.value;
  if (!email) return <main className="container py-12"><div className="card p-6">Please <a className="underline" href="/candidate/login">log in</a>.</div></main>;
  const apps = await prisma.application.findMany({ where:{ candidateEmail: email }, include:{ job:true }, orderBy:{ createdAt:"desc" } });
  return (<main className="container py-12"><div className="mb-4"><h1 className="text-2xl font-bold">My Applications</h1><div className="text-sm text-neutral-500">{email}</div></div>
    <div className="card p-0 overflow-x-auto"><table className="table w-full"><thead><tr><th>Job</th><th>Status</th><th>Date</th><th>CTC</th></tr></thead>
      <tbody>{apps.map(a=>(<tr key={a.id}><td>{a.job?.title || "Biodata"}</td><td><span className="badge">{a.status}</span></td><td>{a.createdAt.toLocaleString()}</td><td>{a.expectedCTC || "-"}</td></tr>))}
        {apps.length===0 && (<tr><td colSpan={4} className="py-10 text-center text-neutral-400">No applications yet.</td></tr>)}</tbody></table></div></main>); }
