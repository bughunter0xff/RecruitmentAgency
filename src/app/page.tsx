import { prisma } from "@/lib/db"; import Link from "next/link";
import JobsList from "@/components/jobs-list"; import BiodataForm from "@/components/biodata-form";
export default async function HomePage(){ const jobs = await prisma.job.findMany({ orderBy:{ postedAt:"desc" } });
  return (<main>
    <section className="container py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
      <div><h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Find your next <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">opportunity</span></h1>
        <p className="mt-4 text-neutral-600 max-w-xl">Browse roles, submit your biodata, and let our recruiters match you to top companies.</p>
        <div className="mt-6 flex gap-3"><a href="#jobs" className="btn">Browse Jobs</a><a href="#biodata" className="btn btn-secondary">Submit Biodata</a></div>
      </div>
      <div className="grid gap-4"><div className="card p-5 flex items-center justify-between"><div><div className="text-sm text-neutral-500">Open Roles</div><div className="text-2xl font-semibold">{jobs.length}</div></div><div className="h-11 w-11 rounded-xl grid place-items-center bg-neutral-900 text-white">🏷️</div></div>
        <div className="grid grid-cols-2 gap-4"><div className="card p-5"><div className="text-sm text-neutral-500">Applications</div><div className="text-2xl font-semibold">—</div></div><div className="card p-5"><div className="text-sm text-neutral-500">Shortlisted</div><div className="text-2xl font-semibold">—</div></div></div></div>
    </section>
    <section id="jobs" className="container py-8"><div className="mb-4 flex items-end justify-between"><h2 className="text-2xl font-bold">Jobs</h2><Link className="text-sm text-neutral-600 hover:text-neutral-800" href="/admin">For recruiters →</Link></div><JobsList jobs={jobs}/></section>
    <section id="biodata" className="container py-8"><div className="mb-4"><h2 className="text-2xl font-bold">Submit Biodata</h2></div><BiodataForm/></section>
  </main>); }
