import { Container } from "@/components/ui/Container";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Conte o que precisa",
    description:
      "Escolha o produto ou serviço e descreva as informações básicas.",
    color: "text-[var(--color-cyan-dark)]",
  },
  {
    title: "Envie os detalhes",
    description:
      "Informe quantidade, medidas, acabamento, prazo e observações.",
    color: "text-[var(--color-magenta)]",
  },
  {
    title: "Receba o atendimento",
    description:
      "Envie a solicitação e fale com a equipe da PPC para confirmar o pedido.",
    color: "text-[#806700]",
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
              <span className={`text-2xl font-black ${step.color}`}>
                {String(index + 1).padStart(2, "0")}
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
