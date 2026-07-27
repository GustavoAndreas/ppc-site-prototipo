import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="produtos" className="bg-[var(--color-paper)] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Produtos"
          title="Produtos gráficos"
          description="Conheça alguns dos materiais que podem ser produzidos conforme as informações do seu projeto."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <QuoteLink selection="" variant="button" className="rounded-full px-7">
            Ver opções de produtos
          </QuoteLink>
        </div>
      </Container>
    </section>
  );
}
