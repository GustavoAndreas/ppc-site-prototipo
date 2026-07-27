import { Container } from "@/components/ui/Container";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { productionTechnology } from "@/data/technology";

export function TechnologySection() {
  return (
    <section id="tecnologia" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="grid overflow-hidden rounded-lg bg-[var(--color-primary-dark)] lg:grid-cols-12">
          <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent-light)]">
              Tecnologia de produção
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              {productionTechnology.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-on-dark-muted)]">
              {productionTechnology.description}
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {productionTechnology.specifications.map((specification) => (
                <li
                  key={specification}
                  className="border-l-2 border-[var(--color-accent)] pl-4 text-sm font-semibold leading-6 text-white"
                >
                  {specification}
                </li>
              ))}
            </ul>
            <QuoteLink
              selection={productionTechnology.quoteSelection}
              variant="light"
              className="mt-8"
            >
              Solicitar orçamento para impressão UV
            </QuoteLink>
          </div>

          {/* TODO: substituir por foto real e autorizada da Epson SureColor V7000 da PPC. */}
          <div className="grid min-h-64 place-items-center border-t border-[var(--color-dark-line)] bg-[var(--color-dark-surface)] p-8 text-center lg:col-span-5 lg:min-h-full lg:border-l lg:border-t-0">
            <div className="max-w-xs">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent-light)]">
                {productionTechnology.name}
              </p>
              <p className="mt-4 text-sm leading-6 text-[var(--color-on-dark-muted)]">
                [SUBSTITUIR POR FOTO REAL DO EQUIPAMENTO]
              </p>
              <p className="mt-3 text-xs leading-5 text-[var(--color-on-dark-muted)]">
                Proporção recomendada: 4:3, mínimo de 1200 × 900 px.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
