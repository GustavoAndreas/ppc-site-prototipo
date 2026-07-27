import Image from "next/image";
import { QuoteLink } from "@/components/ui/QuoteLink";
import type { ServiceCategory } from "@/types/content";

type ServiceCardProps = {
  service: ServiceCategory;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-[var(--color-line)] bg-white">
      <div className="relative aspect-[16/7] overflow-hidden bg-[var(--color-surface-muted)]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
          {service.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
          {service.description}
        </p>
        <ul className="mt-5 grid gap-x-4 gap-y-2 text-sm text-[var(--color-ink)] sm:grid-cols-2">
          {service.examples.map((example) => (
            <li key={example} className="flex gap-2">
              <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-[var(--color-accent)]" aria-hidden="true" />
              <span>{example}</span>
            </li>
          ))}
        </ul>
        <QuoteLink selection={service.name} className="mt-6 w-fit">
          Solicitar orçamento
        </QuoteLink>
      </div>
    </article>
  );
}
