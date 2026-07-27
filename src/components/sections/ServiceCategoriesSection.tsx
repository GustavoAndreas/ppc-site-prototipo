import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { serviceCategories } from "@/data/services";

export function ServiceCategoriesSection() {
  return (
    <section id="servicos" className="bg-[var(--color-gray)] py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="Serviços para diferentes tipos de projeto"
          description="Escolha a categoria mais próxima do material que precisa produzir e envie as informações para orçamento."
        />
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:mt-10">
          {serviceCategories.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
