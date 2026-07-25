import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Escolha o produto",
    description: "Comece pelo material que mais se aproxima do seu projeto.",
  },
  {
    title: "Organize os detalhes",
    description: "Separe quantidade, medidas, material e acabamento desejados.",
  },
  {
    title: "Informe sobre a arte",
    description: "Indique se já possui o arquivo pronto e o prazo desejado.",
  },
  {
    title: "Revise a solicitação",
    description: "Confira as informações antes do futuro envio pelo WhatsApp.",
  },
];

export function QuoteProcessSection() {
  return (
    <section id="como-funciona" className="bg-[#0c2856] py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Prepare as informações do orçamento"
          description="Uma sequência simples para tornar a solicitação mais organizada quando o canal oficial estiver configurado."
          inverse
        />
        <ol className="mt-10 grid border-y border-[#38527a] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-b border-[#38527a] py-8 sm:border-r sm:px-6 sm:last:border-r-0 lg:border-b-0 lg:px-7 first:pl-0"
            >
              <p className="text-sm font-bold text-[#7dd9e8]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-8 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#b9c9df]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
