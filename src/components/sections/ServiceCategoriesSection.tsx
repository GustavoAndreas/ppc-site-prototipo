import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceCategories } from "@/data/services";

export function ServiceCategoriesSection() {
  return (
    <section id="servicos" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="Soluções gráficas para diferentes necessidades"
          description="Encontre opções para a rotina da empresa, estudos, eventos, projetos técnicos e materiais de divulgação."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {serviceCategories.map((service) => (
            <li
              key={service.name}
              className="group border-l-4 border-[var(--color-primary)] bg-[var(--color-surface-muted)] p-6 transition-colors hover:bg-[var(--color-accent-soft)] sm:p-7"
            >
              <span className="block h-1 w-10 bg-[var(--color-accent)]" aria-hidden="true" />
              <h3 className="mt-8 text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                {service.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
