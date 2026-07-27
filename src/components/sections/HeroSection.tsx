import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { company, companyAddress } from "@/data/company";

export function HeroSection() {
  return (
    <section id="inicio" className="bg-[var(--color-paper)] py-10 sm:py-12 lg:py-8">
      <Container>
        <div className="grid items-center gap-8 lg:min-h-[440px] lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              Gráfica rápida, plotagem e impressão em Sorocaba
            </p>
            <h1 className="max-w-4xl text-[clamp(2.35rem,4.4vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-[var(--color-ink)]">
              Impressões e materiais gráficos para empresas, estudos e eventos.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
              Gráfica rápida, plotagem, cópias, encadernações, materiais
              personalizados e impressão UV em Sorocaba.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#orcamento">Solicitar orçamento</ButtonLink>
              <ButtonLink href="#servicos" variant="secondary">
                Ver serviços
              </ButtonLink>
            </div>
            <div className="mt-7 grid gap-3 border-t border-[var(--color-line)] pt-5 text-sm text-[var(--color-muted)] sm:grid-cols-3">
              <a className="font-bold text-[var(--color-ink)] hover:text-[var(--color-primary)]" href={company.phoneHref}>
                {company.phone}
              </a>
              <p>{companyAddress}</p>
              <p>Atendimento em Sorocaba</p>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative aspect-[3/2] max-h-[390px] overflow-hidden bg-white">
              <Image
                src="/images/generated/hero-materiais-graficos.webp"
                alt="Cartões, folder, catálogo, adesivos, apostila e banner de mesa"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-3 left-6 flex h-1 w-32" aria-hidden="true">
              <span className="flex-1 bg-[var(--color-cyan)]" />
              <span className="flex-1 bg-[var(--color-magenta)]" />
              <span className="flex-1 bg-[var(--color-yellow)]" />
              <span className="flex-1 bg-[var(--color-black)]" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
