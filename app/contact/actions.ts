"use server";

import { Resend } from "resend";

type ContactState =
  | { ok: true; message: string }
  | { ok: false; message: string };

function required(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

export async function sendContactEmail(
  _prevState: ContactState | null,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const reason = String(formData.get("reason") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (![name, email, reason, message].every(required)) {
    return { ok: false, message: "Please complete all fields." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      message:
        "Email is not configured yet. Set RESEND_API_KEY to enable sending.",
    };
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      // Requires verified domain in Resend dashboard before going live. Verify at resend.com/domains
      from: "ThatAspect <hello@thataspect.com>",
      to: ["contact@thataspect.com"],
      replyTo: email,
      subject: `ThatAspect contact: ${reason}`,
      text: [
        "New message from ThatAspect.com contact form",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Reason: ${reason}`,
        "",
        message,
      ].join("\n"),
    });

    return {
      ok: true,
      message: "Message sent. We’ll reply as soon as possible.",
    };
  } catch {
    return {
      ok: false,
      message:
        "We couldn’t send your message right now. Please try again shortly.",
    };
  }
}

export type { ContactState };

