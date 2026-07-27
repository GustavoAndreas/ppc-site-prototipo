"use client";

import type { ComponentPropsWithoutRef } from "react";

type QuoteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  selection: string;
  variant?: "text" | "button" | "light";
};

export function QuoteLink({
  selection,
  variant = "text",
  className = "",
  children = "Solicitar orçamento",
  ...props
}: QuoteLinkProps) {
  function selectQuoteItem() {
    if (selection) {
      window.sessionStorage.setItem("ppc-quote-selection", selection);
    }
    window.dispatchEvent(
      new CustomEvent("quote-item-selected", { detail: selection }),
    );
  }

  const variantClasses = {
    text: "text-[var(--color-cyan-dark)] underline decoration-[var(--color-magenta)] underline-offset-4 hover:text-[var(--color-magenta-dark)]",
    button:
      "border border-[var(--color-black)] bg-[var(--color-black)] px-5 py-3 text-white hover:border-[var(--color-magenta-dark)] hover:bg-[var(--color-magenta-dark)]",
    light:
      "border border-white bg-white px-5 py-3 text-[var(--color-black)] hover:border-[var(--color-cyan-soft)] hover:bg-[var(--color-cyan-soft)]",
  }[variant];

  return (
    <a
      href="#orcamento"
      onClick={selectQuoteItem}
      className={`inline-flex min-h-11 items-center justify-center text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
