import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { serviceCategories } from "@/data/services";

export function ServiceCategoriesSection() {
  return (
    <section id="servicos" className="bg-[var(--color-surface-muted)] py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="Escolha o serviço que atende ao seu projeto"
          description="Veja exemplos do que pode ser produzido e envie as informações do material para solicitar um orçamento."
        />
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {serviceCategories.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
