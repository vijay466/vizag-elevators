import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import crypto from "crypto";
import { company } from "@/data/company";
import { readManifest, writeManifest, type Enquiry } from "@/lib/storage";

// Every enquiry is always saved first (so it's never lost, visible at
// /admin/enquiries), then we best-effort email a notification via Resend
// (https://resend.com, needs RESEND_API_KEY). If email isn't configured or
// fails, the enquiry is still safely stored — the admin page is always the
// source of truth.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, interest, message } = body ?? {};

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    const enquiry: Enquiry = {
      id: crypto.randomUUID(),
      name: String(name),
      phone: String(phone),
      email: String(email),
      interest: String(interest || "General enquiry"),
      message: String(message || ""),
      submittedAt: new Date().toISOString(),
      emailed: false,
    };

    // 1. Persist first — this is the part that must not fail silently.
    try {
      const existing = await readManifest<Enquiry[]>("enquiries", []);
      await writeManifest("enquiries", [enquiry, ...existing]);
    } catch (storageErr) {
      console.error("Failed to store enquiry:", storageErr);
      return NextResponse.json(
        { error: "Couldn't save your enquiry right now. Please call us instead." },
        { status: 500 }
      );
    }

    // 2. Best-effort email notification — never blocks a successful response.
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send({
          from: "Vizag Elevators Website <onboarding@resend.dev>",
          to: company.email,
          replyTo: enquiry.email,
          subject: `New enquiry from ${enquiry.name} — ${enquiry.interest}`,
          text: [
            `Name: ${enquiry.name}`,
            `Phone: ${enquiry.phone}`,
            `Email: ${enquiry.email}`,
            `Interested in: ${enquiry.interest}`,
            "",
            "Message:",
            enquiry.message || "(no message provided)",
            "",
            "— Also saved in your admin panel at /admin/enquiries",
          ].join("\n"),
        });
        if (error) {
          console.error("Resend error:", error);
        } else {
          enquiry.emailed = true;
          const current = await readManifest<Enquiry[]>("enquiries", []);
          await writeManifest(
            "enquiries",
            current.map((e) => (e.id === enquiry.id ? { ...e, emailed: true } : e))
          );
        }
      } catch (emailErr) {
        console.error("Email notification failed (enquiry was still saved):", emailErr);
      }
    } else {
      console.warn("RESEND_API_KEY not set — enquiry saved but no email was sent.");
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry route error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
