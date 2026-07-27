import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import {
  company,
  companyAddress,
  companyDirectionsHref,
  companyMapsEmbedHref,
  companyMapsHref,
} from "@/data/company";

export function ContactSection() {
  return (
    <section id="contato" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="relative grid overflow-hidden border border-[var(--color-line)] bg-white lg:grid-cols-12">
          <div className="absolute inset-x-0 top-0 grid h-1 grid-cols-4" aria-hidden="true">
            <span className="bg-[var(--color-cyan)]" />
            <span className="bg-[var(--color-magenta)]" />
            <span className="bg-[var(--color-yellow)]" />
            <span className="bg-[var(--color-black)]" />
          </div>
          <div className="p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              Contato e localização
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[var(--color-ink)] sm:text-4xl">
              PPC Copiadora
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
              Entre em contato para informar o material, as medidas e a quantidade
              que você precisa.
            </p>

            <dl className="mt-7 space-y-5">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  Telefone
                </dt>
                <dd className="mt-1">
                  <a className="text-lg font-bold text-[var(--color-ink)] hover:text-[var(--color-primary)]" href={company.phoneHref}>
                    {company.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  E-mail
                </dt>
                <dd className="mt-1">
                  <a className="break-all font-bold text-[var(--color-ink)] hover:text-[var(--color-primary)]" href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  Endereço
                </dt>
                <dd className="mt-1">
                  <address className="not-italic leading-6 text-[var(--color-ink)]">
                    {companyAddress}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  Horário de atendimento
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">[CONFIRMAR HORÁRIO]</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={company.phoneHref}>Ligar para a PPC</ButtonLink>
              <ButtonLink href={companyMapsHref} target="_blank" rel="noopener noreferrer" variant="secondary">
                Abrir no Google Maps
              </ButtonLink>
              <a
                href={companyDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center text-sm font-bold text-[var(--color-primary)] underline decoration-[var(--color-accent-light)] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                Como chegar
              </a>
            </div>
          </div>

          <div className="min-h-[320px] bg-[var(--color-surface-muted)] lg:col-span-7">
            <iframe
              src={companyMapsEmbedHref}
              title="Localização da PPC Copiadora no Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0 lg:min-h-[370px]"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
