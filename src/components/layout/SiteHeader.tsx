"use client";

import { useRef } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Produtos", href: "#produtos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "Contato", href: "#contato" },
];

export function SiteHeader() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  function closeMobileMenu() {
    mobileMenuRef.current?.removeAttribute("open");
  }

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-[var(--color-ink)] px-4 py-3 text-sm font-bold text-white transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent)]"
      >
        Ir para o conteúdo
      </a>
      <header className="site-header border-b border-[var(--color-line)] bg-[var(--color-paper)]">
        <Container className="flex min-h-20 items-center justify-between gap-5">
          <a
            href="#inicio"
            className="flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
            aria-label={`${company.name} — início`}
          >
            <span
              className="grid size-10 place-items-center bg-[var(--color-primary-dark)] text-sm font-black tracking-[-0.04em] text-white"
              aria-hidden="true"
            >
              PPC
            </span>
            <span className="text-sm font-bold text-[var(--color-ink)] sm:text-base">
              PPC Copiadora
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ButtonLink href="#orcamento" className="hidden xl:inline-flex">
            Solicitar orçamento
          </ButtonLink>

          <details ref={mobileMenuRef} className="relative xl:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center border border-[var(--color-line-strong)] px-4 text-sm font-bold text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 z-50 mt-3 w-[min(19rem,calc(100vw-2.5rem))] border border-[var(--color-line)] bg-white p-3 shadow-sm">
              <nav aria-label="Navegação móvel">
                <ul>
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={closeMobileMenu}
                        className="flex min-h-12 items-center border-b border-[var(--color-line)] px-3 text-sm font-semibold text-[var(--color-ink)] last:border-0 focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href="#orcamento"
                  className="mt-3 w-full"
                  onClick={closeMobileMenu}
                >
                  Solicitar orçamento
                </ButtonLink>
              </nav>
            </div>
          </details>
        </Container>
      </header>
    </>
  );
}
