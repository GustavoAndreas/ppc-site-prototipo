import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#29446f] bg-[#0c2856] py-10 text-white">
      <Container className="grid gap-8 sm:grid-cols-2 sm:items-end">
        <div>
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center text-xl font-black tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd9e8]"
          >
            PPC
          </a>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#d5dfed]">
            Conceito de uma experiência digital mais clara para apresentar
            soluções gráficas.
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-sm font-bold">Protótipo comercial não oficial</p>
          <a
            href="#inicio"
            className="mt-3 inline-flex min-h-11 items-center text-sm text-[#b9c9df] underline decoration-[#55719a] underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd9e8]"
          >
            Voltar ao início
          </a>
        </div>
      </Container>
    </footer>
  );
}
