import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section id="inicio" className="overflow-hidden bg-[var(--color-paper)] py-14 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
            Gráfica rápida e copiadora em Sorocaba
          </p>
          <h1 className="max-w-3xl text-[clamp(2.4rem,6vw,4.75rem)] font-bold leading-[1.01] tracking-[-0.045em] text-[var(--color-ink)]">
            Impressões e materiais gráficos para tirar seus projetos do papel
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-muted)] sm:text-xl">
            De cópias e apostilas a cartões, banners e plotagens, encontre a
            solução ideal e solicite seu orçamento diretamente com a PPC.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#orcamento">Solicitar orçamento</ButtonLink>
            <ButtonLink href="#servicos" variant="secondary">
              Conhecer serviços
            </ButtonLink>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="absolute -right-5 -top-5 size-20 border-r-2 border-t-2 border-[var(--color-accent)]" aria-hidden="true" />
          <div className="relative aspect-[3/2] overflow-hidden bg-white">
            <Image
              src="/images/generated/hero-materiais-graficos.webp"
              alt="Composição de cartões, folder, catálogo, adesivos, apostila e banner de mesa"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
