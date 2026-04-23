import type { Metadata } from "next";

import { Card } from "@/components/Card";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A curated snapshot of work across media production, sponsorship delivery, and portfolio operations.",
};

export default function PortfolioPage() {
  return (
    <Layout className="py-14 sm:py-16">
      <SectionHeader
        eyebrow="Portfolio"
        title="Portfolio"
        description="A clean snapshot of work across media, sponsorship delivery, and operations. Some details may be summarized for discretion."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card
            key={p.id}
            className="flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-[var(--duration-med)] ease-[var(--ease-out)]"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {p.category} · {p.status}
                {p.year ? ` · ${p.year}` : ""}
              </div>
              <div className="mt-3 text-lg font-semibold tracking-tight">
                {p.title}
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                {p.summary}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Layout>
  );
}

