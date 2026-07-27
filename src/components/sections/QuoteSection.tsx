import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/sections/QuoteForm";

export function QuoteSection() {
  return (
    <section id="orcamento" className="bg-[var(--color-surface-muted)] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Orçamento"
          title="Envie as informações do seu material"
          description="Informe produto, quantidade, medidas, prazo e acabamento. A mensagem será organizada para facilitar o atendimento."
          align="center"
        />
        <div className="mt-10 lg:mt-12">
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}
