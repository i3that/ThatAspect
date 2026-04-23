import type { Metadata } from "next";

import { Card } from "@/components/Card";
import { ContactForm } from "@/components/ContactForm";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ThatAspect for partnerships, sponsorships, services, or financing conversations.",
};

export default function ContactPage() {
  return (
    <Layout className="py-14 sm:py-16">
      <SectionHeader
        eyebrow="Contact"
        title="Contact ThatAspect"
        description="Partnerships, sponsorships, services, and financing conversations. We respond with clarity and next steps."
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <ContactForm />
        </Card>

        <Card className="lg:col-span-2">
          <div className="text-sm font-semibold tracking-tight">
            Direct email
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
            Prefer email? Send a concise note and we’ll route it to the right
            owner.
          </p>
          <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Email
            </div>
            <div className="mt-2 text-sm font-semibold tracking-tight">
              contact@thataspect.com
            </div>
          </div>

          <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Response
            </div>
            <div className="mt-2 text-sm font-semibold tracking-tight">
              Typically within 1–3 business days
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}

