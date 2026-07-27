import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { serviceCategories } from "@/data/services";

export function ServiceCategoriesSection() {
  return (
    <section id="servicos" className="bg-[var(--color-gray)] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="Serviços para diferentes tipos de projeto"
          description="Escolha a categoria mais próxima do material que precisa produzir e envie as informações para orçamento."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
          {serviceCategories.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
