import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceCategories } from "@/data/services";

export function ServiceCategoriesSection() {
  return (
    <section id="servicos" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Categorias"
          title="Um ponto de partida para cada tipo de projeto"
          description="Esta organização é demonstrativa e será revisada com a PPC antes de qualquer publicação oficial."
        />
        <ul className="mt-10 grid gap-px border border-[#d8dce2] bg-[#d8dce2] sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {serviceCategories.map((service, index) => (
            <li key={service.name} className="min-h-52 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.14em] text-[#10a8c5]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-10 text-xl font-bold tracking-[-0.02em] text-[#151a22]">
                {service.name}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#56606e]">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
