import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="contato" className="bg-[#f7f6f2] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 border-t border-[#aeb5bf] pt-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Contato" title="Informações oficiais" />
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-xl leading-8 text-[#151a22] sm:text-2xl sm:leading-9">
              Os dados oficiais de contato serão inseridos após a validação da
              proposta.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[#56606e]">
              Nenhum telefone, endereço, e-mail ou horário provisório é
              apresentado neste conceito.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
