import { Container } from "@/components/ui/Container";
import { company, companyAddress } from "@/data/company";

const footerNavigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Produtos", href: "#produtos" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "Contato", href: "#contato" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-primary-dark)] py-12 text-white">
      <Container>
        <div className="grid gap-10 border-b border-[var(--color-dark-line)] pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xl font-black tracking-[-0.03em]">{company.name}</p>
            <p className="mt-3 text-sm leading-6 text-[var(--color-on-dark-muted)]">
              {company.segment} em Sorocaba.
            </p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <p className="text-sm font-bold">Navegação</p>
            <ul className="mt-3 space-y-2">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <a className="text-sm text-[var(--color-on-dark-muted)] hover:text-white" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-sm font-bold">Fale com a PPC</p>
            <a className="mt-3 block text-sm text-[var(--color-on-dark-muted)] hover:text-white" href={company.phoneHref}>
              {company.phone}
            </a>
            <a className="mt-2 block break-all text-sm text-[var(--color-on-dark-muted)] hover:text-white" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
          <div>
            <p className="text-sm font-bold">Endereço</p>
            <address className="mt-3 text-sm not-italic leading-6 text-[var(--color-on-dark-muted)]">
              {companyAddress}
            </address>
          </div>
        </div>
        <p className="pt-6 text-sm text-[var(--color-on-dark-muted)]">
          © PPC Copiadora
        </p>
      </Container>
    </footer>
  );
}
