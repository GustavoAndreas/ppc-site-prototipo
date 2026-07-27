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
  { surface: string; text: string; muted: string; media: string }
> = {
  black: {
    surface: "bg-[var(--color-black)]",
    text: "text-white",
    muted: "text-[var(--color-on-dark-muted)]",
    media: "bg-[var(--color-navy)]",
  },
  yellow: {
    surface: "bg-[var(--color-yellow)]",
    text: "text-[var(--color-black)]",
    muted: "text-[#403900]",
    media: "bg-[#f9df59]",
  },
  cyan: {
    surface: "bg-[var(--color-cyan-soft)]",
    text: "text-[var(--color-black)]",
    muted: "text-[#24444c]",
    media: "bg-[#c8f0f8]",
  },
  magenta: {
    surface: "bg-[var(--color-magenta-dark)]",
    text: "text-white",
    muted: "text-[#f8d9e7]",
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
        className="relative overflow-hidden rounded-[1.75rem] shadow-[0_22px_55px_rgba(16,43,80,0.14)] touch-pan-y"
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
                className={`grid min-h-[25rem] w-full shrink-0 lg:grid-cols-12 ${theme.surface}`}
              >
                <div className="flex flex-col justify-center p-7 pb-16 sm:p-10 sm:pb-16 lg:col-span-5 lg:p-12 lg:pl-16">
                  <p className={`text-xs font-black uppercase tracking-[0.16em] ${theme.text}`}>
                    {slide.eyebrow}
                  </p>
                  <h3 className={`mt-3 max-w-xl text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl ${theme.text}`}>
                    {slide.title}
                  </h3>
                  <p className={`mt-4 max-w-xl text-sm leading-6 sm:text-base ${theme.muted}`}>
                    {slide.description}
                  </p>
                  {slide.technicalLine ? (
                    <p className={`mt-4 max-w-xl text-xs font-semibold leading-5 ${theme.muted}`}>
                      {slide.technicalLine}
                    </p>
                  ) : null}
                  <QuoteLink
                    selection={slide.quoteSelection}
                    variant={slide.accent === "yellow" || slide.accent === "cyan" ? "button" : "light"}
                    className="mt-6 w-fit rounded-full px-6"
                    tabIndex={isCurrent ? 0 : -1}
                  >
                    {slide.quoteLabel}
                  </QuoteLink>
                </div>

                <div className={`relative min-h-72 lg:col-span-7 lg:min-h-full ${theme.media}`}>
                  {slide.image ? (
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 58vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="relative grid h-full min-h-72 place-items-center overflow-hidden p-8 text-center">
                      <div className="absolute -right-12 -top-16 h-60 w-60 rounded-full border-[3rem] border-[var(--color-cyan)] opacity-70" aria-hidden="true" />
                      <div className="absolute bottom-12 left-10 h-20 w-40 rotate-[-8deg] border-2 border-white/50" aria-hidden="true" />
                      <div className="relative max-w-xs rounded-2xl bg-black/25 p-6 backdrop-blur-sm">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-cyan)]">
                          Epson SureColor V7000
                        </p>
                        <p className="mt-4 text-sm leading-6 text-white">
                          [SUBSTITUIR POR FOTO REAL DO EQUIPAMENTO]
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => showSlide(currentIndex - 1)}
          aria-label="Mostrar slide anterior"
          className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-xl font-bold text-[var(--color-black)] shadow-md hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-magenta)] sm:left-5"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => showSlide(currentIndex + 1)}
          aria-label="Mostrar próximo slide"
          className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-xl font-bold text-[var(--color-black)] shadow-md hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-magenta)] sm:right-5"
        >
          →
        </button>
      </div>

      <div className="mt-6 flex justify-center">
        <div className="flex gap-2" aria-label="Selecionar slide">
          {structureSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => showSlide(index)}
              aria-label={`Ir para o slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentIndex ? "true" : undefined}
              className={`h-2.5 rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-magenta)] ${
                index === currentIndex
                  ? "w-9 border-[var(--color-magenta)] bg-[var(--color-magenta)]"
                  : "w-2.5 border-[var(--color-line-strong)] bg-white hover:border-[var(--color-cyan)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
