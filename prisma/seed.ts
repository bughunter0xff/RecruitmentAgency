import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
const jobs = [
  { title:"Frontend Engineer", company:"Confidential (FinTech)", location:"Bengaluru, IN", type:"Full-time", minSalary:1200000, maxSalary:2000000, currency:"INR", experience:"2–5 years", tags:["React","TypeScript","Tailwind","REST"], description:"Build web experiences.", requirements:["2+ years React/Next","Strong TS & CSS","APIs & testing"]},
  { title:"Backend Developer", company:"Confidential (SaaS)", location:"Hyderabad, IN", type:"Full-time", minSalary:1500000, maxSalary:2500000, currency:"INR", experience:"3–7 years", tags:["Node.js","PostgreSQL","Microservices","AWS"], description:"Own APIs & reliability.", requirements:["3+ years Node/Nest","SQL tuning","Cloud exp."]},
  { title:"HR Recruiter", company:"Our Agency", location:"Remote, IN", type:"Contract", minSalary:600000, maxSalary:900000, currency:"INR", experience:"1–3 years", tags:["Sourcing","Screening","ATS","Stakeholder Mgmt"], description:"Bridge talent & opportunity.", requirements:["Full-cycle recruit","Comms","ATS comfort"]},
];
async function main(){
  const email = process.env.SEED_ADMIN_EMAIL || "admin@talentbridge.local";
  const rawPass = process.env.SEED_ADMIN_PASSWORD || "Admin@12345";
  const hash = await bcrypt.hash(rawPass, 10);
  await prisma.user.upsert({ where:{email}, create:{ email, password: hash, role:"ADMIN" }, update:{} });
  for (const j of jobs){
    await prisma.job.create({ data: { ...j, shareToken: Math.random().toString(36).slice(2,10) } });
  }
  console.log("Seeded admin:", email, "jobs:", jobs.length);
}
main().catch(e=>{console.error(e); process.exit(1)}).finally(()=>prisma.$disconnect());
