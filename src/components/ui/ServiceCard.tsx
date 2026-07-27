import Image from "next/image";
import { QuoteLink } from "@/components/ui/QuoteLink";
import type { ServiceCategory } from "@/types/content";

type ServiceCardProps = {
  service: ServiceCategory;
};

const accentClasses = {
  cyan: {
    bar: "bg-[var(--color-cyan)]",
  },
  magenta: {
    bar: "bg-[var(--color-magenta)]",
  },
  yellow: {
    bar: "bg-[var(--color-yellow)]",
  },
  black: {
    bar: "bg-[var(--color-black)]",
  },
} as const;

export function ServiceCard({ service }: ServiceCardProps) {
  const accent = accentClasses[service.accent];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[0_10px_32px_rgba(16,43,80,0.08)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none"
        />
        <span className={`absolute inset-x-0 bottom-0 h-1 ${accent.bar}`} aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--color-ink)]">
          {service.name}
        </h3>
        <QuoteLink selection={service.name} className="mt-4 w-fit">
          Ver possibilidades
        </QuoteLink>
      </div>
    </article>
  );
}
