"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import type { ContactState } from "@/app/contact/actions";
import { sendContactEmail } from "@/app/contact/actions";
import { Button } from "@/components/Button";

const initialState: ContactState | null = null;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="primary"
      disabled={pending}
      aria-disabled={pending}
    >
      {pending ? "Sending…" : "Send message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(sendContactEmail, initialState);

  return (
    <form className="grid gap-4" action={formAction}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Name</span>
          <input
            className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm outline-none focus-visible:outline-none"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Email</span>
          <input
            className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm outline-none focus-visible:outline-none"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-semibold">Reason</span>
        <select
          className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm outline-none focus-visible:outline-none"
          name="reason"
          defaultValue="partnership"
          required
        >
          <option value="partnership">Partnership / Sponsorship</option>
          <option value="services">Services inquiry</option>
          <option value="lending">Lending / financing</option>
          <option value="other">Other</option>
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-semibold">Message</span>
        <textarea
          className="min-h-36 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm outline-none focus-visible:outline-none"
          name="message"
          placeholder="Tell us what you’re looking to build, sponsor, or finance."
          required
        />
      </label>

      {state ? (
        <div
          className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-3 text-sm text-[var(--color-fg)]"
          role="status"
          aria-live="polite"
        >
          <span className="font-semibold">{state.ok ? "Sent" : "Check"}</span>
          <span className="text-[var(--color-muted)]"> — {state.message}</span>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs leading-5 text-[var(--color-muted)]">
          By submitting, you agree we may reply to your email address.
        </div>
        <SubmitButton />
      </div>
    </form>
  );
}

