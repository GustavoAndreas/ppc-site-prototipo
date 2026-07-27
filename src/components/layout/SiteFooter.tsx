import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

const footerNavigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Produtos", href: "#produtos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "Contato", href: "#contato" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-primary-dark)] py-8 text-white">
      <Container className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center">
        <div>
          <div className="relative h-16 w-32 overflow-hidden bg-white p-1">
            <Image
              src="/images/brand/logo-ppc.png"
              alt="PPC Copiadora"
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
          <p className="mt-3 font-bold">PPC Copiadora</p>
          <p className="mt-1 text-sm text-[var(--color-on-dark-muted)]">© PPC Copiadora</p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <ul className="flex flex-wrap gap-x-5 gap-y-3">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <a className="text-sm text-[var(--color-on-dark-muted)] hover:text-white" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm lg:text-right">
          <a className="block font-bold hover:text-[var(--color-accent-light)]" href={company.phoneHref}>
            {company.phone}
          </a>
          <a className="mt-2 block break-all text-[var(--color-on-dark-muted)] hover:text-white" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </div>
      </Container>
    </footer>
  );
}
