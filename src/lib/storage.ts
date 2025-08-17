import fs from "fs"; import path from "path";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
const hasS3 = !!(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY);
let s3: S3Client | null = null;
if (hasS3) {
  s3 = new S3Client({ region: process.env.S3_REGION || "auto", endpoint: process.env.S3_ENDPOINT || undefined,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === "true" || !!process.env.S3_ENDPOINT,
    credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID as string, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string } });
}
export async function saveResumeLocal(file: File){ const dir = path.join(process.cwd(),"uploads"); if(!fs.existsSync(dir)) fs.mkdirSync(dir,{recursive:true});
  const ab = await file.arrayBuffer(); const bytes = Buffer.from(ab); const safe = file.name.replace(/[^a-zA-Z0-9._-]/g,"_"); const key = `${Date.now()}_${safe}`;
  fs.writeFileSync(path.join(dir,key), bytes); return `/uploads/${key}`; }
export async function saveResume(file: File){ if(!hasS3 || !s3) return saveResumeLocal(file); const safe = file.name.replace(/[^a-zA-Z0-9._-]/g,"_"); const key = `resumes/${Date.now()}_${safe}`;
  const Body = Buffer.from(await file.arrayBuffer());
  await s3.send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET as string, Key: key, Body, ContentType: file.type || "application/octet-stream", ACL: process.env.S3_ACL || "private" }));
  const pub = process.env.S3_PUBLIC_BASE_URL; return pub ? `${pub.replace(/\/$/,'')}/${key}` : key; }
