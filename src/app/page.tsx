import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { FeaturedProductsSection } from "@/components/sections/FeaturedProductsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuoteProcessSection } from "@/components/sections/QuoteProcessSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ServiceCategoriesSection } from "@/components/sections/ServiceCategoriesSection";
import { StructureSection } from "@/components/sections/StructureSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection />
        <ServiceCategoriesSection />
        <DifferentialsSection />
        <StructureSection />
        <FeaturedProductsSection />
        <QuoteProcessSection />
        <QuoteSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
