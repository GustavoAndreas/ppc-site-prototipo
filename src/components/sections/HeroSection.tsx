import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section id="inicio" className="overflow-hidden bg-[#f7f6f2] py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#155eef]">
            Protótipo comercial não oficial
          </p>
          <h1 className="max-w-4xl text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.045em] text-[#151a22]">
            Soluções gráficas apresentadas de forma simples
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#56606e] sm:text-xl">
            Encontre materiais para empresas, eventos e projetos pessoais e
            prepare as informações necessárias para solicitar seu orçamento.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#orcamento">Preparar orçamento</ButtonLink>
            <ButtonLink href="#produtos" variant="secondary">
              Ver produtos
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl lg:col-span-5" aria-hidden="true">
          <div className="absolute inset-x-0 bottom-0 top-[12%] border border-[#bfc6cf] bg-white" />
          <div className="absolute left-[7%] top-0 h-[76%] w-[54%] border border-[#151a22] bg-[#0c2856] p-[7%]">
            <div className="h-2 w-1/2 bg-[#7dd9e8]" />
            <div className="mt-[14%] h-[32%] w-full bg-white" />
            <div className="mt-[9%] h-2 w-4/5 bg-[#89a0bf]" />
            <div className="mt-[5%] h-2 w-3/5 bg-[#89a0bf]" />
          </div>
          <div className="absolute bottom-[8%] right-[4%] h-[54%] w-[52%] border border-[#151a22] bg-[#155eef] p-[8%]">
            <div className="h-full border border-white">
              <div className="m-[12%] aspect-square border border-white bg-[#10a8c5]" />
            </div>
          </div>
          <div className="absolute right-0 top-[4%] size-5 border-2 border-[#151a22]" />
          <div className="absolute bottom-0 left-0 h-1 w-16 bg-[#10a8c5]" />
        </div>
      </Container>
    </section>
  );
}
