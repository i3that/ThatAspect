import Link from "next/link";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition-colors duration-[var(--duration-med)] ease-[var(--ease-out)] disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-fg)] text-[var(--color-bg)] hover:bg-[#2a2a2a] dark:hover:bg-[#e7e7e7] dark:bg-[var(--color-fg)] dark:text-[var(--color-bg)]",
  secondary:
    "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-fg)] shadow-[var(--shadow-sm)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-2)]",
  ghost:
    "text-[var(--color-fg)] hover:bg-[var(--color-surface-2)]",
};

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

type ButtonAsButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLinkProps = BaseProps & {
  href: string;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">;

export function Button(props: ButtonAsButtonProps): React.ReactElement;
export function Button(props: ButtonAsLinkProps): React.ReactElement;
export function Button(
  props: ButtonAsButtonProps | ButtonAsLinkProps,
): React.ReactElement {
  const variant = props.variant ?? "secondary";
  const className = cn(base, variants[variant], props.className);

  if ("href" in props && typeof props.href === "string") {
    const { href, children, ...rest } = props;
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  const { children, ...rest } = props;
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}

