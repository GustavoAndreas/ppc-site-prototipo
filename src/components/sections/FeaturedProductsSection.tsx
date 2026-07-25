import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="produtos" className="bg-[var(--color-paper)] py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Produtos"
          title="Materiais para comunicar, apresentar e organizar"
          description="Conheça algumas das soluções que você pode solicitar à PPC Copiadora."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden bg-white transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-surface-muted)]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                />
              </div>
              <div className="border-x border-b border-[var(--color-line)] p-6">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                  {product.name}
                </h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-[var(--color-muted)]">
                  {product.description}
                </p>
                <a
                  href="#orcamento"
                  className="mt-6 inline-flex min-h-11 items-center font-bold text-[var(--color-primary)] underline decoration-[var(--color-accent-light)] underline-offset-4 hover:text-[var(--color-primary-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  Pedir orçamento
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
