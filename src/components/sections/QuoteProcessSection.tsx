import { Container } from "@/components/ui/Container";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Conte o que precisa",
    description: "Escolha o produto ou serviço e descreva a sua ideia.",
  },
  {
    title: "Envie os detalhes",
    description: "Informe medidas, quantidade e se já possui a arte pronta.",
  },
  {
    title: "Receba o atendimento",
    description: "Entre em contato pelos canais da PPC para dar continuidade.",
  },
];

export function QuoteProcessSection() {
  return (
    <section id="como-funciona" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do pedido ao atendimento em três passos"
        />
        <ol className="mt-10 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-5 border-t border-[var(--color-line-strong)] pt-6">
              <span className="text-sm font-black text-[var(--color-primary)]">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-[var(--color-ink)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <QuoteLink selection="" variant="button" className="mt-8">
          Preparar orçamento
        </QuoteLink>
      </Container>
    </section>
  );
}
