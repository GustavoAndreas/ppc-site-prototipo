import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="produtos" className="bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Produtos"
          title="Produtos gráficos"
          description="Conheça alguns dos materiais que podem ser produzidos conforme as informações do seu projeto."
        />
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
