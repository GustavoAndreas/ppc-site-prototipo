import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function QuoteCalloutSection() {
  return (
    <section id="orcamento" className="bg-[#155eef] py-16 sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d8eeff]">
            Próxima etapa
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Organize seu projeto antes de solicitar o orçamento
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#e4efff]">
            Produto, quantidade, medidas, tipo de impressão, material,
            acabamento, arte pronta e observações farão parte do futuro fluxo.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <ButtonLink href="#como-funciona" variant="light">
            Rever como funciona
          </ButtonLink>
          <p className="mt-3 text-xs leading-5 text-[#d8eeff]">
            O envio pelo WhatsApp será habilitado após a confirmação do número
            oficial.
          </p>
        </div>
      </Container>
    </section>
  );
}
