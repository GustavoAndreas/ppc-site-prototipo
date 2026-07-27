import Image from "next/image";
import { QuoteLink } from "@/components/ui/QuoteLink";
import type { FeaturedProduct } from "@/types/content";

type ProductCardProps = {
  product: FeaturedProduct;
};

const accentClasses = {
  cyan: "bg-[var(--color-cyan)]",
  magenta: "bg-[var(--color-magenta)]",
  yellow: "bg-[var(--color-yellow)]",
  black: "bg-[var(--color-black)]",
} as const;

export function ProductCard({ product }: ProductCardProps) {
  const accent = accentClasses[product.accent];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.15rem] bg-white shadow-[0_8px_28px_rgba(16,43,80,0.08)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-[var(--color-gray)]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </div>
      <div className="relative flex flex-1 flex-col p-5 pt-6">
        <span className={`absolute left-5 top-0 h-1 w-10 ${accent}`} aria-hidden="true" />
        <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--color-ink)]">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
          {product.description}
        </p>
        <QuoteLink selection={product.name} className="mt-5 w-fit">
          Pedir orçamento
        </QuoteLink>
      </div>
    </article>
  );
}
