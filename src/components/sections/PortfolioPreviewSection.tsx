import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PortfolioPreviewSection() {
  return (
    <section id="portfolio" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Portfólio demonstrativo"
            title="Uma área preparada para apresentar trabalhos"
            description="A composição abaixo utiliza apenas formas abstratas. Trabalhos reais dependerão de seleção e autorização."
          />
          <p className="w-fit border border-[#d8dce2] px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#56606e]">
            Imagens demonstrativas
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[10rem] gap-4 sm:grid-cols-2 sm:auto-rows-[13rem] lg:mt-14 lg:grid-cols-12 lg:auto-rows-[11rem]">
          <div className="relative overflow-hidden bg-[#155eef] sm:row-span-2 lg:col-span-5" aria-hidden="true">
            <div className="absolute inset-[12%] border border-white p-[8%]">
              <div className="h-2 w-1/2 bg-white" />
              <div className="mt-[12%] h-[55%] bg-[#0c2856]" />
            </div>
          </div>
          <div className="relative overflow-hidden border border-[#d8dce2] bg-[#f7f6f2] lg:col-span-4" aria-hidden="true">
            <div className="absolute -bottom-[12%] left-[14%] aspect-square w-[48%] border border-[#151a22] bg-[#10a8c5]" />
            <div className="absolute right-[10%] top-[14%] h-2 w-[32%] bg-[#151a22]" />
          </div>
          <div className="relative overflow-hidden bg-[#0c2856] lg:col-span-3" aria-hidden="true">
            <div className="absolute inset-x-[20%] bottom-0 top-[18%] border border-[#7dd9e8] bg-white" />
          </div>
          <div className="relative overflow-hidden border border-[#d8dce2] bg-white lg:col-span-3" aria-hidden="true">
            <div className="absolute left-[10%] top-[15%] size-[44%] bg-[#155eef]" />
            <div className="absolute bottom-[15%] right-[10%] size-[34%] border border-[#151a22]" />
          </div>
          <div className="relative overflow-hidden bg-[#10a8c5] lg:col-span-4" aria-hidden="true">
            <div className="absolute inset-y-[14%] left-[12%] w-[34%] bg-[#0c2856]" />
            <div className="absolute inset-y-[14%] right-[12%] w-[34%] border border-white" />
          </div>
        </div>
      </Container>
    </section>
  );
}
