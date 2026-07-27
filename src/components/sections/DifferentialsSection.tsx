import { Container } from "@/components/ui/Container";

const differentials = [
  {
    title: "Atendimento direto",
    description:
      "Envie as informações do material e fale com a equipe responsável pelo orçamento.",
    accent: "bg-[var(--color-cyan)]",
  },
  {
    title: "Produção sob medida",
    description:
      "Quantidade, formato, papel e acabamento são definidos conforme cada projeto.",
    accent: "bg-[var(--color-magenta)]",
  },
  {
    title: "Pequenos e grandes formatos",
    description:
      "Serviços para documentos, materiais comerciais, projetos técnicos e comunicação visual.",
    accent: "bg-[var(--color-yellow)]",
  },
  {
    title: "Orçamento organizado",
    description:
      "O formulário reúne as principais informações para facilitar o atendimento.",
    accent: "bg-[var(--color-black)]",
  },
];

export function DifferentialsSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-magenta)]">
            Diferenciais
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-4xl lg:text-[2.75rem]">
            Por que produzir com a PPC?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
            Um atendimento organizado para entender o material e encaminhar cada
            solicitação com as informações necessárias.
          </p>
        </div>

        <ol className="relative mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
          <span
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-[var(--color-line)] xl:block"
            aria-hidden="true"
          />
          {differentials.map((item, index) => (
            <li key={item.title} className="relative text-center">
              <div
                className={`relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl ${item.accent} ${
                  item.title === "Pequenos e grandes formatos"
                    ? "text-[var(--color-black)]"
                    : "text-white"
                }`}
                aria-hidden="true"
              >
                <span className="text-sm font-black">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[var(--color-muted)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
