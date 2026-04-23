import Link from "next/link";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Layout } from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout className="py-20 sm:py-28">
      <Card className="mx-auto max-w-2xl p-10">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
          404
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
          The page you requested doesn’t exist or has moved. If you believe this
          is an error, contact us and we’ll route you quickly.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="primary">
            Return home
          </Button>
          <Button href="/contact" variant="secondary">
            Contact
          </Button>
        </div>

        <div className="mt-8 text-xs text-[var(--color-muted)]">
          <span className="font-semibold text-[var(--color-fg)]">Tip:</span>{" "}
          Use the navigation above, or go to{" "}
          <Link href="/portfolio" className="underline underline-offset-4">
            Portfolio
          </Link>
          .
        </div>
      </Card>
    </Layout>
  );
}

