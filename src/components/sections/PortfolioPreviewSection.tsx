import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const portfolioItems = [
  {
    src: "/images/generated/portfolio-materiais-corporativos.webp",
    alt: "Conjunto de papelaria corporativa em azul e branco",
    className: "sm:col-span-2 lg:col-span-7 lg:row-span-2",
  },
  {
    src: "/images/generated/portfolio-grandes-formatos.webp",
    alt: "Plotagem, cartaz e impressos de grande formato",
    className: "lg:col-span-5",
  },
  {
    src: "/images/generated/portfolio-materiais-eventos.webp",
    alt: "Convites, marcadores e materiais impressos para eventos",
    className: "lg:col-span-5",
  },
  {
    src: "/images/generated/portfolio-materiais-promocionais.webp",
    alt: "Folders, etiquetas e materiais promocionais impressos",
    className: "sm:col-span-2 lg:col-span-12",
  },
];

export function PortfolioPreviewSection() {
  return (
    <section className="bg-[var(--color-primary-dark)] py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Inspirações"
          title="Algumas possibilidades para o seu projeto"
          description="Materiais impressos podem assumir diferentes formatos e combinações para atender cada necessidade."
          inverse
        />
        <div className="mt-10 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[16rem]">
          {portfolioItems.map((item) => (
            <div key={item.src} className={`relative overflow-hidden ${item.className}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="eager"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 60vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
