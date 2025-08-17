import { NextResponse } from "next/server"; import { prisma } from "@/lib/db"; import bcrypt from "bcryptjs";
export async function POST(req: Request){ const { name, email, password } = await req.json(); if(!email || !password) return new NextResponse("Bad Request",{status:400});
  const exists = await prisma.candidate.findUnique({ where:{ email } }); if (exists) return new NextResponse("Conflict",{status:409});
  const hash = await bcrypt.hash(password, 10); await prisma.candidate.create({ data: { email, name, password: hash } }); return NextResponse.json({ ok:true }); }
