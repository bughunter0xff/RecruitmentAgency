import { NextResponse } from "next/server"; import { prisma } from "@/lib/db";
export async function GET(req: Request){ const { searchParams } = new URL(req.url); const q = searchParams.get("q") || ""; const status = searchParams.get("status") || undefined;
  const where: any = {}; if (status) where.status = status; if (q){ where.OR = [ { name:{ contains:q, mode:"insensitive" }}, { email:{ contains:q, mode:"insensitive" }}, { phone:{ contains:q, mode:"insensitive" }}, { job:{ title:{ contains:q, mode:"insensitive" }}} ]; }
  const apps = await prisma.application.findMany({ where, orderBy:{ createdAt:"desc" }, include:{ job:true } }); return NextResponse.json({ apps }); }
export async function POST(req: Request){ const form = await req.formData(); const now = new Date().toISOString(); const timeline = [{ at: now, label: "Submitted" }];
  const skills = (form.get("skills") as string | null)?.split(",").map(s=>s.trim()).filter(Boolean) || []; const links = { linkedin: form.get("linkedin") || undefined, github: form.get("github") || undefined, portfolio: form.get("portfolio") || undefined };
  const resume = form.get("resume") as File | null; let resumeKey: string | undefined = undefined; if (resume){ const mod = await import("@/lib/storage"); resumeKey = await mod.saveResume(resume); }
  const jobId = form.get("jobId")?.toString() || undefined; const job = jobId ? await prisma.job.findUnique({ where:{ id: jobId } }) : null;
  const created = await prisma.application.create({ data: { jobId, source: jobId ? "Job Apply":"Biodata", name: String(form.get("name")||""), email: String(form.get("email")||""), phone: String(form.get("phone")||""), city: String(form.get("city")||""),
    experienceYears: form.get("experienceYears") ? Number(form.get("experienceYears")) : undefined, education: String(form.get("education")||""), skills, currentCTC: String(form.get("currentCTC")||""), expectedCTC: String(form.get("expectedCTC")||""), noticePeriod: String(form.get("noticePeriod")||""),
    links, resumeKey, coverLetter: String(form.get("coverLetter")||""), status:"Submitted", timeline, candidateEmail: String(form.get("email")||"") } });
  try { const mod = await import("@/lib/notify"); await mod.notifyNewApplicationAdmin({ name: String(form.get("name")||""), email: String(form.get("email")||""), jobTitle: job?.title }); } catch {}
  return NextResponse.json({ ok:true, id: created.id }); }
