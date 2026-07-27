import type { ServiceCategory } from "@/types/content";

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Impressões e gráfica rápida",
    description:
      "Impressões para documentos, materiais comerciais, trabalhos, apresentações e necessidades do dia a dia.",
    examples: [
      "Cartões de visita",
      "Documentos",
      "Folders",
      "Convites",
      "Certificados",
      "Apresentações",
    ],
    image: "/images/generated/portfolio-materiais-promocionais.webp",
    imageAlt: "Documentos, folders e materiais impressos em composição demonstrativa",
    accent: "cyan",
  },
  {
    name: "Plotagem e grandes formatos",
    description:
      "Impressões em grandes formatos para projetos técnicos, apresentações, eventos e comunicação visual.",
    examples: [
      "Plantas",
      "Projetos técnicos",
      "Pranchas",
      "Banners",
      "Cartazes",
      "Pôsteres",
    ],
    image: "/images/generated/portfolio-grandes-formatos.webp",
    imageAlt: "Projetos e materiais impressos em grandes formatos",
    accent: "magenta",
  },
  {
    name: "Apostilas, livros e encadernações",
    description:
      "Impressão, organização e acabamento de materiais com várias páginas.",
    examples: [
      "Apostilas",
      "Manuais",
      "Trabalhos acadêmicos",
      "Livros",
      "Catálogos",
      "Encadernações",
    ],
    image: "/images/generated/apostila.webp",
    imageAlt: "Apostila impressa com encadernação espiral",
    accent: "yellow",
  },
  {
    name: "Materiais promocionais e corporativos",
    description:
      "Materiais personalizados para empresas, equipes, produtos, campanhas e eventos.",
    examples: [
      "Adesivos",
      "Crachás",
      "Pastas",
      "Papelaria empresarial",
      "Tags",
      "Materiais institucionais",
    ],
    image: "/images/generated/portfolio-materiais-corporativos.webp",
    imageAlt: "Materiais corporativos e papelaria em composição demonstrativa",
    accent: "black",
  },
];
