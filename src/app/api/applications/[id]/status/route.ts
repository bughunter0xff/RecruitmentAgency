import { NextResponse } from "next/server"; import { prisma } from "@/lib/db"; import { authOptions } from "@/lib/auth"; import { getServerSession } from "next-auth";
export async function PATCH(req: Request, { params }: { params: { id: string } }){
  const session = await getServerSession(authOptions); if(!session) return new NextResponse("Unauthorized",{status:401}); const { status } = await req.json(); if(!status) return new NextResponse("Bad Request",{status:400});
  const app = await prisma.application.findUnique({ where:{ id: params.id } }); if(!app) return new NextResponse("Not Found",{status:404});
  const timeline = Array.isArray(app.timeline) ? (app.timeline as any) : []; timeline.push({ at: new Date().toISOString(), label: status });
  const updated = await prisma.application.update({ where:{ id: params.id }, data:{ status, timeline } });
  try { const mod = await import("@/lib/notify"); const job = updated.jobId ? await prisma.job.findUnique({ where:{ id: updated.jobId } }) : null;
    await mod.notifyCandidateStatus({ email: updated.email, phone: updated.phone, name: updated.name, jobTitle: job?.title, status }); } catch {}
  return NextResponse.json({ ok:true, id: updated.id }); }
