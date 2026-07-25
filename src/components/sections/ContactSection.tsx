import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { company, companyAddress, companyMapsHref } from "@/data/company";

export function ContactSection() {
  return (
    <section id="contato" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">Contato</p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.035em] text-[var(--color-ink)] sm:text-5xl">
              Fale com a PPC Copiadora
            </h2>
            <p className="mt-5 text-lg leading-8 text-[var(--color-muted)]">
              Entre em contato para conversar sobre seu material gráfico.
            </p>
          </div>
          <div className="grid gap-px bg-[var(--color-line)] sm:grid-cols-2 lg:col-span-7">
            <div className="bg-[var(--color-paper)] p-6">
              <p className="text-sm font-bold text-[var(--color-muted)]">Telefone</p>
              <a className="mt-3 block text-xl font-bold text-[var(--color-ink)] hover:text-[var(--color-primary)]" href={company.phoneHref}>
                {company.phone}
              </a>
            </div>
            <div className="bg-[var(--color-paper)] p-6">
              <p className="text-sm font-bold text-[var(--color-muted)]">E-mail</p>
              <a className="mt-3 block break-all font-bold text-[var(--color-ink)] hover:text-[var(--color-primary)]" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </div>
            <div className="bg-[var(--color-paper)] p-6 sm:col-span-2">
              <p className="text-sm font-bold text-[var(--color-muted)]">Endereço</p>
              <address className="mt-3 text-lg not-italic leading-7 text-[var(--color-ink)]">
                {companyAddress}
              </address>
            </div>
            <div className="flex flex-col gap-3 bg-white pt-5 sm:col-span-2 sm:flex-row">
              <ButtonLink href={company.phoneHref}>Ligar para a PPC</ButtonLink>
              <ButtonLink href={`mailto:${company.email}`} variant="secondary">Enviar e-mail</ButtonLink>
              <ButtonLink href={companyMapsHref} target="_blank" rel="noopener noreferrer" variant="secondary">
                Como chegar
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
