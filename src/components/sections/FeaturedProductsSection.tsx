import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="produtos" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Produtos"
          title="Produtos gráficos para empresas, estudos e eventos"
          description="Cartões, banners, apostilas, folders, adesivos, crachás e outros materiais produzidos conforme as informações do projeto."
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 xl:grid-cols-5">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="group flex h-full flex-col overflow-hidden border border-[var(--color-line)] bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-surface-muted)]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                  {product.description}
                </p>
                <p className="mt-3 border-l-2 border-[var(--color-accent)] pl-3 text-xs leading-5 text-[var(--color-muted)]">
                  <span className="font-bold text-[var(--color-ink)]">Indicado para: </span>
                  {product.application}
                </p>
                <QuoteLink selection={product.name} className="mt-5 w-fit">
                  Pedir orçamento
                </QuoteLink>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
