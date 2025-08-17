import { NextResponse } from "next/server"; import { prisma } from "@/lib/db"; import { getServerSession } from "next-auth"; import { authOptions } from "@/lib/auth";
export async function GET(){ const session = await getServerSession(authOptions); if(!session) return new NextResponse("Unauthorized",{status:401});
  const apps = await prisma.application.findMany({ include:{ job:true }, orderBy:{ createdAt:"desc" } });
  const headers = ["id","source","jobTitle","name","email","phone","city","experienceYears","skills","currentCTC","expectedCTC","noticePeriod","status","createdAt","resumeKey"];
  const rows = apps.map(a => [ a.id, a.source, a.job?.title || "", a.name, a.email, a.phone, a.city || "", a.experienceYears ?? "", (a.skills || []).join("; "), a.currentCTC || "", a.expectedCTC || "", a.noticePeriod || "", a.status, a.createdAt.toISOString(), a.resumeKey || "" ]
    .map(x => `"${String(x).replaceAll('"','""')}"`).join(","));
  return new NextResponse([headers.join(","), ...rows].join("\n"), { headers:{ "Content-Type":"text/csv; charset=utf-8" } }); }
