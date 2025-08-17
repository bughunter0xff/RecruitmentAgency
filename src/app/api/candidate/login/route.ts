import { NextResponse } from "next/server"; import { prisma } from "@/lib/db"; import bcrypt from "bcryptjs";
export async function POST(req: Request){ const { email, password } = await req.json(); const cand = await prisma.candidate.findUnique({ where:{ email } });
  if(!cand) return new NextResponse("Unauthorized",{status:401}); const ok = await bcrypt.compare(password, cand.password); if(!ok) return new NextResponse("Unauthorized",{status:401});
  const res = NextResponse.json({ ok:true }); res.cookies.set("cand_email", cand.email, { httpOnly:false, sameSite:"lax", path:"/" }); return res; }
