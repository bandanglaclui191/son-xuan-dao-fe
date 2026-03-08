import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/product/FeaturedProducts";
import { ColorInspiration } from "@/components/home/ColorInspiration";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";
import { Testimonials } from "@/components/home/Testimonials";
import { CTASection } from "@/components/home/CTASection";
import { PartnerLogos } from "@/components/home/PartnerLogos";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryGrid />
      <FeaturedProducts />
      <ColorInspiration />
      <WhyChooseUs />
      <ProjectShowcase />
      <Testimonials />
      <CTASection />
      <PartnerLogos />
    </>
  );
}