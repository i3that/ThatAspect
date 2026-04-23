import Image from "next/image";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-220px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--color-surface-2)] blur-3xl" />
          <div className="absolute right-[-140px] top-[120px] h-[380px] w-[380px] rounded-full bg-[color:var(--color-accent)]/10 blur-3xl" />
        </div>

        <Layout className="py-16 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold tracking-tight text-[var(--color-muted)] shadow-[var(--shadow-sm)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                Media production & holding company
              </div>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                ThatAspect builds durable value through{" "}
                <span className="text-[var(--color-muted)]">
                  content, services, and family-owned ventures.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-[var(--color-muted)] sm:text-lg sm:leading-8">
                We own and operate a portfolio of subsidiary LLCs. Our work
                spans premium media production, practical operations, and
                partner-ready sponsorship delivery—built with systems that scale
                and standards that hold.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contact" variant="primary">
                  Contact ThatAspect
                </Button>
                <Button href="/portfolio" variant="secondary">
                  Explore portfolio
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: "Structure", value: "Holding Co." },
                  { label: "Work", value: "Media + Ops" },
                  { label: "Partners", value: "Sponsors" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                      {s.label}
                    </div>
                    <div className="mt-2 text-sm font-semibold tracking-tight">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <Card className="p-8">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]">
                    <Image
                      src="/assets/logo.png"
                      alt="ThatAspect logo"
                      fill
                      sizes="40px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold tracking-tight">
                      ThatAspect Ltd. Co.
                    </div>
                    <div className="text-xs text-[var(--color-muted)]">
                      A premium public face for partners
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <Card tone="muted" className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                      Mission
                    </div>
                    <div className="mt-2 text-sm leading-6">
                      Build a disciplined, family-owned portfolio that
                      compounds—creative outputs on the front end, operational
                      excellence underneath.
                    </div>
                  </Card>
                  <Card tone="muted" className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                      Approach
                    </div>
                    <div className="mt-2 text-sm leading-6">
                      Minimal strategy. Clear systems. Measurable delivery for
                      sponsors, lenders, and operating partners.
                    </div>
                  </Card>
                </div>

                <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                    Brand statement
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-fg)]">
                    A modern holding company designed to be understood quickly
                    and trusted over time.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </Layout>
      </section>

      <section className="border-t border-[var(--color-border)]">
        <Layout className="py-16 sm:py-20">
          <SectionHeader
            eyebrow="Portfolio"
            title="Featured projects"
            description="A snapshot of work across media, services, and operations. Portfolio entries are intentionally high-level until finalized."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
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
                  {p.tags.slice(0, 3).map((t) => (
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

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="text-sm font-semibold tracking-tight">
                Partner with ThatAspect
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                If you’re exploring sponsorship, services, or financing, we’ll
                share the current portfolio view and align on expectations
                quickly.
              </p>
            </div>
            <div className="flex gap-3">
              <Button href="/services" variant="secondary">
                Services
              </Button>
              <Button href="/contact" variant="primary">
                Contact
              </Button>
            </div>
          </div>
        </Layout>
      </section>
    </div>
  );
}
