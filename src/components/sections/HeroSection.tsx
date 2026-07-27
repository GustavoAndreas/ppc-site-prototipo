import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[var(--color-paper)] py-10 sm:py-12 lg:py-8">
      <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-white/60 lg:block" aria-hidden="true" />
      <Container>
        <div className="relative grid items-center gap-10 lg:min-h-[456px] lg:grid-cols-12 lg:gap-14">
          <div className="relative z-20 lg:col-span-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              Gráfica rápida, plotagem e impressão em Sorocaba
            </p>
            <h1 className="max-w-3xl text-[clamp(2.45rem,4.5vw,3.8rem)] font-bold leading-[1.01] tracking-[-0.05em] text-[var(--color-ink)]">
              Impressões e materiais gráficos para empresas, estudos e eventos.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
              Gráfica rápida, plotagem, cópias, encadernações, materiais
              personalizados e impressão UV em Sorocaba.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#orcamento" className="rounded-full px-7">
                Solicitar orçamento
              </ButtonLink>
              <ButtonLink href="#servicos" variant="secondary" className="rounded-full px-7">
                Ver serviços
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl pb-5 lg:col-span-6 lg:pb-0">
            <div
              className="absolute -right-20 -top-10 h-72 w-72 rounded-full bg-[var(--color-yellow)] sm:h-80 sm:w-80"
              aria-hidden="true"
            />
            <div className="absolute -left-5 top-12 h-20 w-20 rounded-2xl bg-[var(--color-cyan)]" aria-hidden="true" />
            <div className="absolute -bottom-1 right-4 h-24 w-24 rotate-12 rounded-2xl bg-[var(--color-magenta)]" aria-hidden="true" />
            <div className="relative z-10 ml-auto aspect-[4/3] w-[92%] overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_60px_rgba(16,43,80,0.16)]">
              <Image
                src="/images/generated/hero-materiais-graficos.webp"
                alt="Cartões, folder, catálogo, adesivos, apostila e banner de mesa"
                fill
                priority
                sizes="(max-width: 1023px) 92vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 z-20 flex h-2 w-40 overflow-hidden rounded-full" aria-hidden="true">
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
