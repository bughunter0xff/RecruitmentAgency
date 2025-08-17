import sgMail from "@sendgrid/mail"; import twilio from "twilio";
const SG_KEY = process.env.SENDGRID_API_KEY || ""; const FROM_EMAIL = process.env.FROM_EMAIL || "no-reply@talentbridge.local";
if (SG_KEY) sgMail.setApiKey(SG_KEY);
function toIntl(phone?: string | null){
  if (!phone) return null;
  const p = phone.trim();
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return `+${p.slice(2)}` as any;
  const d = p.replace(/\D/g, "");
  if (!d) return null;
  if (d.length === 10) return `+91${d}`;
  return `+${d}`;
}
export async function notifyCandidateStatus({ email, phone, name, jobTitle, status }:{ email?:string; phone?:string; name?:string; jobTitle?:string; status:string; }){
  const subject = `Your application status: ${status}`;
  const text = `Hello ${name||""},\n\nYour application${jobTitle?` for ${jobTitle}`:""} is now: ${status}.\n\n— TalentBridge`;
  if (SG_KEY && email) { await sgMail.send({ to: email, from: FROM_EMAIL, subject, text }); }
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_WHATSAPP_FROM){
    const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    const to = toIntl(phone);
    if (to){ await client.messages.create({ from:`whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`, to:`whatsapp:${to}`, body:text }); }
  }
}
export async function notifyNewApplicationAdmin({ name, email, jobTitle }:{ name:string; email:string; jobTitle?:string }){
  const subject = `New ${jobTitle?`application for ${jobTitle}`:"biodata submission"}`;
  const text = `Candidate: ${name} <${email}>\n${jobTitle?`Applied to: ${jobTitle}`:"Biodata"}`;
  if (SG_KEY && process.env.ADMIN_NOTIFY_EMAIL) await sgMail.send({ to: process.env.ADMIN_NOTIFY_EMAIL, from: FROM_EMAIL, subject, text });
}
