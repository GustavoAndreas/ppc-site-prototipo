import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructureCarousel } from "@/components/sections/StructureCarousel";

export function StructureSection() {
  return (
    <section id="estrutura" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Estrutura"
          title="Estrutura e soluções"
          description="Conheça alguns equipamentos, processos e serviços disponíveis para diferentes tipos de produção."
        />
        <div className="mt-10 lg:mt-12">
          <StructureCarousel />
        </div>
      </Container>
    </section>
  );
}
