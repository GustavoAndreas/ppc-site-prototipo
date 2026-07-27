import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/sections/QuoteForm";

export function QuoteSection() {
  return (
    <section id="orcamento" className="bg-[var(--color-surface-muted)] py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Orçamento"
          title="Envie as informações do seu material"
          description="Informe produto, quantidade, medidas, prazo e acabamento. A mensagem será organizada para facilitar o atendimento."
        />
        <div className="mt-10 lg:mt-12">
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}
