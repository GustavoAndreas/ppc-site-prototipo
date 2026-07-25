import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

const navigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Produtos", href: "#produtos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
];

export function SiteHeader() {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-[#151a22] px-4 py-3 text-sm font-bold text-white transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-[#10a8c5]"
      >
        Ir para o conteúdo
      </a>
      <header className="site-header border-b border-[#d8dce2] bg-[#f7f6f2]">
        <Container className="flex min-h-20 items-center justify-between gap-6">
        <a
          href="#inicio"
          className="flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155eef]"
          aria-label="PPC — início"
        >
          <span
            className="grid size-10 place-items-center bg-[#0c2856] text-sm font-black tracking-[-0.04em] text-white"
            aria-hidden="true"
          >
            PPC
          </span>
          <span className="hidden text-sm font-bold text-[#151a22] sm:block">
            Conceito de novo site
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-[#56606e] transition-colors hover:text-[#155eef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155eef]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href="#orcamento" className="hidden lg:inline-flex">
          Preparar orçamento
        </ButtonLink>

        <details className="relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center border border-[#aeb5bf] px-4 text-sm font-bold text-[#151a22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155eef] [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 z-50 mt-3 w-[min(18rem,calc(100vw-2.5rem))] border border-[#d8dce2] bg-white p-3">
            <nav aria-label="Navegação móvel">
              <ul>
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex min-h-12 items-center border-b border-[#e8eaed] px-3 text-sm font-semibold text-[#151a22] last:border-0 focus-visible:outline-2 focus-visible:outline-[#155eef]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ButtonLink href="#orcamento" className="mt-3 w-full">
                Preparar orçamento
              </ButtonLink>
            </nav>
          </div>
        </details>
        </Container>
      </header>
    </>
  );
}
