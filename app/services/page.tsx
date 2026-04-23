import type { Metadata } from "next";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Content production, delivery/service operations, consulting, and sponsorship management.",
};

export default function ServicesPage() {
  return (
    <Layout className="py-14 sm:py-16">
      <SectionHeader
        eyebrow="Services"
        title="Services built for accountability"
        description="A focused set of services aligned with the ThatAspect portfolio. Minimal on promises—strong on delivery."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <Card key={s.id} className="hover:-translate-y-0.5 transition-transform duration-[var(--duration-med)] ease-[var(--ease-out)]">
            <div className="text-lg font-semibold tracking-tight">{s.title}</div>
            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
              {s.description}
            </p>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-[var(--color-muted)]">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <div className="text-sm font-semibold tracking-tight">
            Start with a scope
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
            Share your goals and timeline. We’ll respond with a fit check, an
            outline, and next steps.
          </p>
        </div>
        <Button href="/contact" variant="primary">
          Contact
        </Button>
      </div>
    </Layout>
  );
}

