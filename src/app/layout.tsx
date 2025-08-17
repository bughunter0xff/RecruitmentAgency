import "./globals.css"; import { ReactNode } from "react"; import Link from "next/link"; import { getServerSession } from "next-auth"; import { authOptions } from "@/lib/auth";
export const metadata = { title: "TalentBridge Recruitment", description: "Recruitment & Job Placement" };
export default async function RootLayout({ children }: { children: ReactNode }){
  const session = await getServerSession(authOptions);
  return (<html lang="en"><body>
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-neutral-200/60"><div className="container py-3 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 font-bold text-lg"><span className="grid place-items-center h-9 w-9 rounded-2xl bg-neutral-900 text-white">TB</span>TalentBridge</Link>
      <nav className="hidden md:flex items-center gap-3">
        <a href="#jobs" className="btn btn-secondary">Jobs</a>
        <a href="#biodata" className="btn btn-secondary">Submit Biodata</a>
        <Link href="/candidate/login" className="btn btn-secondary">Candidate</Link>
        <Link href="/admin" className="btn">Admin</Link>
      </nav>
    </div></header>
    {children}
    <footer className="border-t border-neutral-200/70 py-10 text-center text-sm text-neutral-500">© {new Date().getFullYear()} TalentBridge Recruitment. All rights reserved.</footer>
  </body></html>); }
