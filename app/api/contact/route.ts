import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/mailer";

type ContactPayload = {
  mode: "guided" | "simple" | "audit";
  name: string;
  email?: string;
  org?: string;
  website?: string;
  audience?: string;
  stage?: string;
  services?: string[];
  unsure?: boolean;
  description?: string;
  budget?: string;
  start?: string;
  message?: string;
  business?: string;
  phone?: string;
  need?: string;
  context?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const phone = body.phone?.trim();

  if (!name || (!phone && (!email || !isEmail(email)))) {
    return NextResponse.json({ error: "Name and a valid email or phone number are required." }, { status: 400 });
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }

  const rows: [string, string][] = [["Name", name]];
  if (email) rows.push(["Email", email]);
  if (phone) rows.push(["Phone", phone]);
  if (body.business) rows.push(["Business", body.business]);
  if (body.need) rows.push(["Need", body.need]);
  if (body.context) rows.push(["Context", body.context]);
  if (body.org) rows.push(["Company", body.org]);
  if (body.website) rows.push(["Website", body.website]);
  if (body.audience) rows.push(["Who they are", body.audience]);
  if (body.stage) rows.push(["Stage", body.stage]);
  if (body.services?.length) rows.push(["Services", body.services.join(", ")]);
  if (body.unsure) rows.push(["Services", "Not sure yet"]);
  if (body.budget) rows.push(["Budget", body.budget]);
  if (body.start) rows.push(["Start", body.start]);
  if (body.description) rows.push(["Project description", body.description]);
  if (body.message) rows.push(["Message", body.message]);

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table>${rows.map(([label, value]) => `<tr><td><strong>${label}</strong></td><td>${value}</td></tr>`).join("")}</table>`;

  try {
    await sendContactEmail({
      subject: `New website inquiry from ${name}`,
      text,
      html,
      replyTo: email,
    });
  } catch (error) {
    console.error("Failed to send contact email", error);
    return NextResponse.json({ error: "Could not send your message right now. Please try again shortly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
