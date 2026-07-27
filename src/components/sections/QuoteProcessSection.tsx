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
    <section id="como-funciona" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do pedido ao atendimento em três passos"
          description="Organize as principais informações do material para facilitar o início do atendimento."
          align="center"
        />
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <span className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-px bg-[var(--color-line)] md:block" aria-hidden="true" />
          {steps.map((step, index) => (
            <li key={step.title} className="relative text-center">
              <span className={`relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-xl font-black shadow-[0_6px_24px_rgba(16,43,80,0.12)] ${step.color}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-bold text-[var(--color-ink)]">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[var(--color-muted)]">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <QuoteLink selection="" variant="button" className="rounded-full px-7">
            Preparar orçamento
          </QuoteLink>
        </div>
      </Container>
    </section>
  );
}
