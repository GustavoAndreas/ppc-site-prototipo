export type CmykAccent = "cyan" | "magenta" | "yellow" | "black";

export type ServiceCategory = {
  name: string;
  description: string;
  examples: string[];
  image: string;
  imageAlt: string;
  accent: CmykAccent;
};

export type FeaturedProduct = {
  name: string;
  description: string;
  examples: string[];
  image: string;
  imageAlt: string;
  accent: CmykAccent;
};

export type StructureSlide = {
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  quoteLabel: string;
  quoteSelection: string;
  image: string | null;
  imageAlt: string;
  accent: CmykAccent;
};
