import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedProductsSection } from "@/components/sections/FeaturedProductsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioPreviewSection } from "@/components/sections/PortfolioPreviewSection";
import { QuoteCalloutSection } from "@/components/sections/QuoteCalloutSection";
import { QuoteProcessSection } from "@/components/sections/QuoteProcessSection";
import { ServiceCategoriesSection } from "@/components/sections/ServiceCategoriesSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection />
        <ServiceCategoriesSection />
        <FeaturedProductsSection />
        <QuoteProcessSection />
        <PortfolioPreviewSection />
        <QuoteCalloutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
