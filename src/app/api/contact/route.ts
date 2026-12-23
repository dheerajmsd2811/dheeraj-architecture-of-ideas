import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { PROFILE } from "@/data/profile";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  service: string;
  message: string;
}

function validatePayload(body: unknown): { data?: ContactPayload; error?: string } {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }
  const raw = body as Record<string, unknown>;
  const name = String(raw.name ?? "").trim();
  const email = String(raw.email ?? "").trim();
  const subject = String(raw.subject ?? "").trim();
  const service = String(raw.service ?? "").trim();
  const message = String(raw.message ?? "").trim();

  if (!name || name.length > 120) {
    return { error: "Please provide a name (1–120 characters)." };
  }
  if (!email || email.length > 180 || !EMAIL_RE.test(email)) {
    return { error: "Please provide a valid email address." };
  }
  if (!subject || subject.length > 160) {
    return { error: "Please provide a subject (1–160 characters)." };
  }
  if (service.length > 100) {
    return { error: "Service selection must be 100 characters or fewer." };
  }
  if (!message || message.length > 2000) {
    return { error: "Please provide a message (1–2000 characters)." };
  }

  return { data: { name, email, subject, service, message } };
}

export async function POST(req: NextRequest) {
  let parsed: unknown;
  try {
    parsed = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed JSON payload." }, { status: 400 });
  }

  const { data, error } = validatePayload(parsed);
  if (!data || error) {
    return NextResponse.json(
      { ok: false, error: error ?? "Validation failed." },
      { status: 400 }
    );
  }

  const record = {
    ...data,
    receivedAt: new Date().toISOString(),
  };

  // 1. Resend email delivery when RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Dheeraj Ecosystem <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `[Dheeraj Ecosystem] ${data.subject} — ${data.name}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nService: ${
          data.service || "General Inquiry"
        }\nSubject: ${data.subject}\n\nMessage:\n${data.message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email service rejected delivery. Please email ${PROFILE.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      delivery: "email",
      message: "Message delivered to Dheeraj's inbox. Thank you for reaching out!",
    });
  }

  // 2. Webhook delivery when CONTACT_WEBHOOK_URL is configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!hookRes.ok) {
        return NextResponse.json(
          { ok: false, error: `Webhook delivery failed. Please email ${PROFILE.email} directly.` },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        delivery: "webhook",
        message: "Message forwarded successfully. Thank you for reaching out!",
      });
    } catch {
      return NextResponse.json(
        { ok: false, error: `Unable to reach webhook. Please email ${PROFILE.email} directly.` },
        { status: 502 }
      );
    }
  }

  // 3. Persistent local JSONL archival in Node server mode
  try {
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(path.join(dataDir, "messages.jsonl"), `${JSON.stringify(record)}\n`, "utf-8");

    return NextResponse.json({
      ok: true,
      delivery: "local-archive",
      message:
        "Message saved to the local inquiry archive (configure RESEND_API_KEY or CONTACT_WEBHOOK_URL for live email forwarding).",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `No email delivery provider configured in this environment. Please email ${PROFILE.email} directly.`,
      },
      { status: 503 }
    );
  }
}
