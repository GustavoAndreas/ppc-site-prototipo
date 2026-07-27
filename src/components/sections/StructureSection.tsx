import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructureCarousel } from "@/components/sections/StructureCarousel";

export function StructureSection() {
  return (
    <section id="estrutura" className="bg-[var(--color-surface-muted)] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Estrutura"
          title="Estrutura e soluções"
          description="Conheça alguns equipamentos, processos e serviços disponíveis para diferentes tipos de produção."
          align="center"
        />
        <div className="mt-10 lg:mt-12">
          <StructureCarousel />
        </div>
      </Container>
    </section>
  );
}
