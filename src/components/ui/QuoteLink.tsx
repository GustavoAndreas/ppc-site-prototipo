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
    text: "text-[var(--color-primary)] underline decoration-[var(--color-accent-light)] underline-offset-4 hover:text-[var(--color-primary-dark)]",
    button:
      "border border-[var(--color-primary)] bg-[var(--color-primary)] px-5 py-3 text-white hover:border-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)]",
    light:
      "border border-white bg-white px-5 py-3 text-[var(--color-primary-dark)] hover:border-[var(--color-accent-soft)] hover:bg-[var(--color-accent-soft)]",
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
