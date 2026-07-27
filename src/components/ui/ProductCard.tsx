import Image from "next/image";
import { QuoteLink } from "@/components/ui/QuoteLink";
import type { FeaturedProduct } from "@/types/content";

type ProductCardProps = {
  product: FeaturedProduct;
};

const accentClasses = {
  cyan: {
    border: "border-t-[var(--color-cyan)]",
    marker: "bg-[var(--color-cyan)]",
  },
  magenta: {
    border: "border-t-[var(--color-magenta)]",
    marker: "bg-[var(--color-magenta)]",
  },
  yellow: {
    border: "border-t-[var(--color-yellow)]",
    marker: "bg-[var(--color-yellow)]",
  },
  black: {
    border: "border-t-[var(--color-black)]",
    marker: "bg-[var(--color-black)]",
  },
} as const;

export function ProductCard({ product }: ProductCardProps) {
  const accent = accentClasses[product.accent];

  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-md border border-t-4 border-[var(--color-line)] bg-white ${accent.border}`}>
      <div className="relative aspect-[16/9] overflow-hidden bg-[var(--color-gray)]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
          {product.description}
        </p>
        <ul className="mt-5 grid gap-x-4 gap-y-2 text-sm text-[var(--color-ink)] sm:grid-cols-2">
          {product.examples.map((example) => (
            <li key={example} className="flex gap-2">
              <span className={`mt-[0.6rem] h-px w-3 shrink-0 ${accent.marker}`} aria-hidden="true" />
              <span>{example}</span>
            </li>
          ))}
        </ul>
        <QuoteLink selection={product.name} className="mt-6 w-fit">
          Pedir orçamento
        </QuoteLink>
      </div>
    </article>
  );
}
