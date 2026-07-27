import type { ServiceCategory } from "@/types/content";

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Gráfica rápida",
    description:
      "Produção ágil de materiais impressos para empresas, eventos, profissionais e projetos pessoais.",
    examples: [
      "Cartões de visita",
      "Folders e panfletos",
      "Convites",
      "Certificados",
    ],
    image: "/images/generated/folder.webp",
    imageAlt: "Folder impresso em composição de estúdio",
  },
  {
    name: "Plotagem",
    description:
      "Impressões em grandes formatos para projetos técnicos, apresentações e comunicação visual.",
    examples: [
      "Plantas e projetos",
      "Pranchas",
      "Cartazes",
      "Banners",
    ],
    image: "/images/generated/portfolio-grandes-formatos.webp",
    imageAlt: "Plotagem e materiais impressos em grandes formatos",
  },
  {
    name: "Cópias e impressões",
    description:
      "Documentos coloridos ou em preto e branco, em diferentes tamanhos e tipos de papel.",
    examples: [
      "Documentos",
      "Apresentações",
      "Trabalhos",
      "Formulários",
    ],
    image: "/images/generated/portfolio-materiais-promocionais.webp",
    imageAlt: "Conjunto de impressos em diferentes formatos e papéis",
  },
  {
    name: "Apostilas e encadernações",
    description:
      "Impressão, organização e acabamento de materiais de estudo, apresentação e treinamento.",
    examples: [
      "Apostilas",
      "Trabalhos acadêmicos",
      "Manuais",
      "Encadernação espiral",
    ],
    image: "/images/generated/apostila.webp",
    imageAlt: "Apostila impressa com encadernação espiral",
  },
  {
    name: "Materiais promocionais",
    description:
      "Materiais personalizados para divulgação, campanhas, eventos e identificação.",
    examples: [
      "Adesivos",
      "Crachás",
      "Tags",
      "Peças promocionais",
    ],
    image: "/images/generated/adesivos.webp",
    imageAlt: "Cartela e adesivos personalizados recortados",
  },
  {
    name: "Materiais corporativos",
    description:
      "Materiais impressos para comunicação, apresentação e organização empresarial.",
    examples: [
      "Papelaria empresarial",
      "Pastas",
      "Cartões",
      "Materiais institucionais",
    ],
    image: "/images/generated/portfolio-materiais-corporativos.webp",
    imageAlt: "Papelaria corporativa com pastas, envelopes e cartões",
  },
];
