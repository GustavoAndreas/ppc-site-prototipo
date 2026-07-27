"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { structureSlides } from "@/data/structure";
import type { CmykAccent } from "@/types/content";

const slideThemes: Record<
  CmykAccent,
  { surface: string; text: string; muted: string; detail: string; media: string }
> = {
  black: {
    surface: "bg-[var(--color-black)]",
    text: "text-white",
    muted: "text-[var(--color-on-dark-muted)]",
    detail: "border-[var(--color-cyan)]",
    media: "bg-[var(--color-navy)]",
  },
  yellow: {
    surface: "bg-[var(--color-yellow)]",
    text: "text-[var(--color-black)]",
    muted: "text-[#403900]",
    detail: "border-[var(--color-black)]",
    media: "bg-[#f9df59]",
  },
  cyan: {
    surface: "bg-[var(--color-cyan-soft)]",
    text: "text-[var(--color-black)]",
    muted: "text-[#24444c]",
    detail: "border-[var(--color-cyan)]",
    media: "bg-[#c8f0f8]",
  },
  magenta: {
    surface: "bg-[var(--color-magenta-dark)]",
    text: "text-white",
    muted: "text-[#f8d9e7]",
    detail: "border-[var(--color-yellow)]",
    media: "bg-[#a91358]",
  },
};

export function StructureCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const slideCount = structureSlides.length;

  function showSlide(index: number) {
    setCurrentIndex((index + slideCount) % slideCount);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(currentIndex + 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      showSlide(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      showSlide(slideCount - 1);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    pointerStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    if (pointerStartX.current === null) return;
    const distance = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(distance) < 45) return;
    showSlide(distance < 0 ? currentIndex + 1 : currentIndex - 1);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    pointerStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (pointerStartX.current === null) return;
    const distance = (event.changedTouches[0]?.clientX ?? pointerStartX.current) -
      pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(distance) < 45) return;
    showSlide(distance < 0 ? currentIndex + 1 : currentIndex - 1);
  }

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Estrutura e soluções da PPC"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-magenta)]"
    >
      <p className="sr-only" aria-live="polite">
        Slide {currentIndex + 1} de {slideCount}: {structureSlides[currentIndex].title}
      </p>

      <div
        className="overflow-hidden rounded-lg touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {structureSlides.map((slide, index) => {
            const theme = slideThemes[slide.accent];
            const isCurrent = index === currentIndex;

            return (
              <article
                key={slide.title}
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${slideCount}`}
                aria-hidden={!isCurrent}
                className={`grid min-h-[32rem] w-full shrink-0 lg:grid-cols-12 ${theme.surface}`}
              >
                <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
                  <p className={`text-xs font-black uppercase tracking-[0.16em] ${theme.text}`}>
                    {slide.eyebrow}
                  </p>
                  <h3 className={`mt-4 max-w-2xl text-3xl font-bold tracking-[-0.03em] sm:text-4xl ${theme.text}`}>
                    {slide.title}
                  </h3>
                  <p className={`mt-5 max-w-2xl text-base leading-7 ${theme.muted}`}>
                    {slide.description}
                  </p>
                  <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {slide.details.map((detail) => (
                      <li
                        key={detail}
                        className={`border-l-2 pl-4 text-sm font-semibold leading-6 ${theme.detail} ${theme.text}`}
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <QuoteLink
                    selection={slide.quoteSelection}
                    variant={slide.accent === "yellow" || slide.accent === "cyan" ? "button" : "light"}
                    className="mt-8 w-fit"
                    tabIndex={isCurrent ? 0 : -1}
                  >
                    {slide.quoteLabel}
                  </QuoteLink>
                </div>

                <div className={`relative min-h-64 lg:col-span-5 lg:min-h-full ${theme.media}`}>
                  {slide.image ? (
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 42vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full min-h-64 place-items-center p-8 text-center">
                      <div className="max-w-xs">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-cyan)]">
                          Epson SureColor V7000
                        </p>
                        <p className="mt-4 text-sm leading-6 text-white">
                          [SUBSTITUIR POR FOTO REAL DO EQUIPAMENTO]
                        </p>
                        <p className="mt-3 text-xs leading-5 text-[var(--color-on-dark-muted)]">
                          Proporção recomendada: 4:3, mínimo de 1200 × 900 px.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" aria-label="Selecionar slide">
          {structureSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => showSlide(index)}
              aria-label={`Ir para o slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentIndex ? "true" : undefined}
              className={`h-3 w-10 border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-magenta)] ${
                index === currentIndex
                  ? "border-[var(--color-magenta)] bg-[var(--color-magenta)]"
                  : "border-[var(--color-line-strong)] bg-white hover:border-[var(--color-cyan)]"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => showSlide(currentIndex - 1)}
            aria-label="Mostrar slide anterior"
            className="min-h-11 border border-[var(--color-black)] bg-white px-5 text-sm font-bold text-[var(--color-black)] hover:bg-[var(--color-gray)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-magenta)]"
          >
            Anterior
          </button>
          <button
            type="button"
            onClick={() => showSlide(currentIndex + 1)}
            aria-label="Mostrar próximo slide"
            className="min-h-11 border border-[var(--color-black)] bg-[var(--color-black)] px-5 text-sm font-bold text-white hover:border-[var(--color-magenta-dark)] hover:bg-[var(--color-magenta-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-magenta)]"
          >
            Próximo
          </button>
        </div>
      </div>
    </div>
  );
}
