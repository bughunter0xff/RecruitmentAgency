import { NextResponse } from "next/server"; import path from "path"; import fs from "fs";
export async function GET(_: Request, { params }: { params: { key: string } }){
  const f = path.join(process.cwd(), "uploads", params.key);
  if (!fs.existsSync(f)) return new NextResponse("Not found", { status: 404 });
  const data = fs.readFileSync(f);
  return new NextResponse(data, { headers: { "Content-Type":"application/octet-stream","Content-Disposition":`inline; filename="${params.key}"` } });
}
