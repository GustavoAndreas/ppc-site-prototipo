import type { ServiceCategory } from "@/types/content";

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Gráfica rápida",
    description:
      "Produção ágil de materiais impressos para empresas, eventos, profissionais e projetos pessoais.",
    examples: [
      "Cartões de visita",
      "Folders e panfletos",
      "Convites e certificados",
      "Cardápios",
    ],
    image: "/images/generated/folder.webp",
    imageAlt: "Folder impresso em composição de estúdio",
  },
  {
    name: "Plotagem",
    description:
      "Impressão em grandes formatos para projetos técnicos, comunicação visual e apresentações.",
    examples: [
      "Plantas e projetos técnicos",
      "Cartazes e banners",
      "Pôsteres",
      "Pranchas",
    ],
    image: "/images/generated/portfolio-grandes-formatos.webp",
    imageAlt: "Plotagem e materiais impressos em grandes formatos",
  },
  {
    name: "Cópias e impressões",
    description:
      "Impressões e cópias coloridas ou em preto e branco, em diferentes tamanhos e tipos de papel.",
    examples: [
      "Documentos e formulários",
      "Apresentações",
      "Trabalhos escolares",
      "Papéis especiais",
    ],
    image: "/images/generated/portfolio-materiais-promocionais.webp",
    imageAlt: "Conjunto de impressos em diferentes formatos e papéis",
  },
  {
    name: "Apostilas e encadernações",
    description:
      "Organização, impressão e acabamento de materiais de estudo, treinamento e apresentação.",
    examples: [
      "Apostilas e manuais",
      "Trabalhos acadêmicos",
      "Encadernação espiral",
      "Capas e acabamentos",
    ],
    image: "/images/generated/apostila.webp",
    imageAlt: "Apostila impressa com encadernação espiral",
  },
  {
    name: "Materiais promocionais",
    description:
      "Materiais personalizados para divulgação, campanhas, eventos e identificação.",
    examples: [
      "Adesivos e tags",
      "Crachás",
      "Materiais para eventos",
      "Peças promocionais",
    ],
    image: "/images/generated/adesivos.webp",
    imageAlt: "Cartela e adesivos personalizados recortados",
  },
  {
    name: "Materiais corporativos",
    description:
      "Materiais impressos e personalizados para a comunicação e organização da empresa.",
    examples: [
      "Papelaria empresarial",
      "Pastas e cartões",
      "Envelopes",
      "Materiais institucionais",
    ],
    image: "/images/generated/portfolio-materiais-corporativos.webp",
    imageAlt: "Papelaria corporativa com pastas, envelopes e cartões",
  },
];
