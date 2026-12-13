import nodemailer from "nodemailer";

const SALES_INBOX = "sales@rivorasolutions.net";

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw new Error("Missing SMTP_HOST, SMTP_PORT, SMTP_USER or SMTP_PASS environment variables.");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendContactEmail({ subject, text, html, replyTo }: { subject: string; text: string; html: string; replyTo?: string }) {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Rivora website" <${process.env.SMTP_USER}>`,
    to: SALES_INBOX,
    replyTo,
    subject,
    text,
    html,
  });
}
