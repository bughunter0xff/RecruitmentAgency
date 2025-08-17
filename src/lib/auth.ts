import NextAuth, { NextAuthOptions, getServerSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [ Credentials({ name:"Credentials", credentials:{ email:{label:"Email", type:"email"}, password:{label:"Password", type:"password"} },
    async authorize(c){ if(!c?.email||!c?.password) return null; const u = await prisma.user.findUnique({ where:{ email:c.email }}); if(!u) return null; const ok = await bcrypt.compare(c.password, u.password); if(!ok) return null; return { id:u.id, email:u.email, name:u.name, role:u.role }; } }) ],
  callbacks: { async jwt({ token, user }){ if(user) (token as any).role = (user as any).role; return token; }, async session({ session, token }){ (session as any).role = (token as any).role; return session; } },
  pages: { signIn: "/admin/login" },
};
export const getSession = () => getServerSession(authOptions);
