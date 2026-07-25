import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="produtos" className="bg-[#f7f6f2] py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Seleção provisória"
          title="Produtos em destaque"
          description="Exemplos de como os produtos poderão ser encontrados e consultados no novo site."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <article
              key={product.name}
              className="group border border-[#d8dce2] bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#d8dce2] bg-[#e9edf2]" aria-hidden="true">
                <div
                  className={`absolute border border-[#151a22] ${
                    index % 3 === 0
                      ? "inset-[16%] bg-[#155eef]"
                      : index % 3 === 1
                        ? "bottom-[12%] left-[18%] right-[18%] top-[9%] bg-[#0c2856]"
                        : "bottom-[15%] left-[10%] right-[24%] top-[15%] bg-white"
                  }`}
                />
                <div className="absolute bottom-[10%] right-[8%] h-[36%] w-[32%] border border-[#151a22] bg-[#10a8c5]" />
                <div className="absolute left-[8%] top-[8%] h-1 w-10 bg-[#151a22]" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#151a22]">
                  {product.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#56606e]">
                  {product.description}
                </p>
                <a
                  href="#orcamento"
                  className="mt-6 inline-flex min-h-11 items-center text-sm font-bold text-[#155eef] underline decoration-[#a9c4ff] underline-offset-4 hover:text-[#0c2856] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155eef]"
                >
                  Preparar orçamento
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
