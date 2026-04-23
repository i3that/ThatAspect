import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/subsidiaries", label: "Subsidiaries" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="text-sm font-semibold tracking-tight">
              ThatAspect Ltd. Co.
            </div>
            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
              A modern media production and holding company building content,
              services, and family-owned ventures.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {footerLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-fg)]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] md:flex-row md:items-center md:justify-between">
          <div>© {year} ThatAspect Ltd. Co. All rights reserved.</div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <span>Built for partners, sponsors, and lenders.</span>
            <span className="hidden md:inline">·</span>
            <span>Some portfolio details may be summarized for discretion.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

