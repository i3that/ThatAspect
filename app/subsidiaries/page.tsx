import type { Metadata } from "next";

import { Card } from "@/components/Card";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { subsidiaries } from "@/data/subsidiaries";

export const metadata: Metadata = {
  title: "Subsidiaries",
  description:
    "A portfolio of operating entities owned and supported by ThatAspect Ltd. Co.",
};

export default function SubsidiariesPage() {
  return (
    <Layout className="py-14 sm:py-16">
      <SectionHeader
        eyebrow="Subsidiaries"
        title="Subsidiary LLCs"
        description="Each subsidiary operates in a defined lane. The holding company sets standards, supports execution, and keeps the portfolio coherent for partners."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subsidiaries.map((s) => (
          <Card key={s.id} className="hover:-translate-y-0.5 transition-transform duration-[var(--duration-med)] ease-[var(--ease-out)]">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              {s.legalType} · {s.status}
            </div>
            <div className="mt-3 text-lg font-semibold tracking-tight">
              {s.name}
            </div>
            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
              {s.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.focusAreas.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-1 text-xs font-medium text-[var(--color-muted)]"
                >
                  {a}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Layout>
  );
}

