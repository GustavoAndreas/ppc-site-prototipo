import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/sections/QuoteForm";

export function QuoteSection() {
  return (
    <section id="orcamento" className="bg-[var(--color-surface-muted)] py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Orçamento"
          title="Conte o que você precisa"
          description="Organize as informações do seu projeto e escolha como entrar em contato com a PPC."
        />
        <div className="mt-10 lg:mt-12">
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}
