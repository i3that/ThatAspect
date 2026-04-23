import type { Metadata } from "next";

import { Card } from "@/components/Card";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { subsidiaries } from "@/data/subsidiaries";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "ThatAspect is a modern holding company: clear structure, disciplined operations, and premium media production.",
};

export default function AboutPage() {
  return (
    <Layout className="py-14 sm:py-16">
      <SectionHeader
        eyebrow="About"
        title="A modern holding company with a clear operating standard"
        description="ThatAspect Ltd. Co. is built to own and operate: premium media, partner-ready sponsorships, and family-owned service ventures—organized under a holding structure designed for long-term durability."
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="text-sm font-semibold tracking-tight">
            Company overview
          </div>
          <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
            We structure ventures intentionally. The holding company provides
            governance, reporting, and operational support so each subsidiary
            can execute with focus—while the portfolio stays coherent to
            sponsors, lenders, and partners.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "What we hold",
                value: "Subsidiary LLCs across media and services",
              },
              {
                label: "What we produce",
                value: "Premium content and partner sponsorship programs",
              },
              {
                label: "How we operate",
                value: "Clear systems, quality control, and accountability",
              },
              {
                label: "Who we serve",
                value: "Sponsors, customers, operating partners, and lenders",
              },
            ].map((i) => (
              <div
                key={i.label}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {i.label}
                </div>
                <div className="mt-2 text-sm font-semibold tracking-tight">
                  {i.value}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="text-sm font-semibold tracking-tight">Values</div>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-[var(--color-muted)]">
            <li>
              <span className="font-semibold text-[var(--color-fg)]">
                Clarity
              </span>{" "}
              over noise
            </li>
            <li>
              <span className="font-semibold text-[var(--color-fg)]">
                Discipline
              </span>{" "}
              in execution
            </li>
            <li>
              <span className="font-semibold text-[var(--color-fg)]">
                Craft
              </span>{" "}
              in production
            </li>
            <li>
              <span className="font-semibold text-[var(--color-fg)]">
                Reliability
              </span>{" "}
              for partners
            </li>
          </ul>
        </Card>
      </div>

      <div className="mt-14">
        <SectionHeader
          eyebrow="Structure"
          title="Holding structure"
          description="ThatAspect sits at the center—providing shared standards and oversight—while subsidiaries operate independently inside their lanes."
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
                {s.focusAreas.slice(0, 4).map((a) => (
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
      </div>

      <div className="mt-14">
        <SectionHeader
          eyebrow="Team"
          title="Leadership"
          description="A compact, operator-led team focused on execution. Bios and titles can be expanded as public profiles are finalized."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <Card key={m.id} className="hover:-translate-y-0.5 transition-transform duration-[var(--duration-med)] ease-[var(--ease-out)]">
              <div className="text-lg font-semibold tracking-tight">
                {m.name}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--color-muted)]">
                {m.role}
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                {m.bio}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}

