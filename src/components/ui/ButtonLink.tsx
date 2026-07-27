import type { ComponentPropsWithoutRef } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "secondary" | "light";
};

const variants = {
  primary:
    "border-[var(--color-black)] bg-[var(--color-black)] text-white hover:border-[var(--color-magenta-dark)] hover:bg-[var(--color-magenta-dark)]",
  secondary:
    "border-[var(--color-line-strong)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-white",
  light:
    "border-white bg-white text-[var(--color-black)] hover:border-[var(--color-cyan-soft)] hover:bg-[var(--color-cyan-soft)]",
};

export function ButtonLink({
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center border px-5 py-3 text-center text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
