import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "default" | "muted";
};

export function Card({ className, tone = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-sm)] transition-shadow",
        tone === "default"
          ? "bg-[var(--color-surface)]"
          : "bg-[var(--color-surface-2)]",
        "hover:shadow-[var(--shadow-md)]",
        className,
      )}
      {...props}
    />
  );
}

