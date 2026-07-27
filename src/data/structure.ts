import type { StructureSlide } from "@/types/content";

// Especificações do primeiro slide verificadas na ficha oficial da Epson Brasil:
// https://epson.com.br/Para-empresas/Impressoras/Impressoras-de-Grande-Formato/Impressora-Epson-SureColor-V7000/p/SCV7000PE
export const structureSlides: StructureSlide[] = [
  {
    eyebrow: "Impressão UV",
    title: "Impressão direta em materiais rígidos",
    description:
      "Com a Epson SureColor V7000, a PPC realiza impressões coloridas diretamente sobre diferentes superfícies, com tinta branca e verniz para detalhes e acabamentos diferenciados.",
    technicalLine:
      "Área de até 2,50 × 1,25 m · materiais de até 80 mm · tinta branca e verniz · cura LED-UV",
    quoteLabel: "Conhecer impressão UV",
    quoteSelection: "Impressão UV",
    image: null,
    imageAlt: "",
    accent: "black",
  },
  {
    eyebrow: "Grandes formatos",
    title: "Plotagem para projetos e apresentações",
    description:
      "Impressões em grandes formatos para plantas, projetos técnicos, pranchas, cartazes, banners e apresentações.",
    quoteLabel: "Conhecer grandes formatos",
    quoteSelection: "Plotagem e grandes formatos",
    image: "/images/generated/portfolio-grandes-formatos.webp",
    imageAlt: "Projetos e materiais impressos em grandes formatos",
    accent: "yellow",
  },
  {
    eyebrow: "Documentos",
    title: "Cópias e impressões para diferentes necessidades",
    description:
      "Documentos coloridos ou em preto e branco para trabalhos, apresentações, formulários e materiais do dia a dia.",
    quoteLabel: "Conhecer cópias e impressões",
    quoteSelection: "Impressões e gráfica rápida",
    image: "/images/generated/portfolio-materiais-promocionais.webp",
    imageAlt: "Documentos e materiais impressos em composição demonstrativa",
    accent: "cyan",
  },
  {
    eyebrow: "Materiais encadernados",
    title: "Apostilas, livros e encadernações",
    description:
      "Impressão, organização e encadernação de materiais com várias páginas para estudo, treinamento, apresentação ou consulta.",
    quoteLabel: "Conhecer encadernações",
    quoteSelection: "Apostilas, livros e encadernações",
    image: "/images/generated/apostila.webp",
    imageAlt: "Apostila impressa com encadernação espiral",
    accent: "magenta",
  },
];
