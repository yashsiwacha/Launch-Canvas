import type { Metadata } from "next";

import {
  FeaturesGridSection,
  FinalCtaSection,
  HomeHeroSection,
  HowItWorksSection,
  PricingPreviewSection,
  ProductPreviewSection,
  TestimonialsSection,
  WhoItsForSection,
} from "@/components/sections/home-sections";

export const metadata: Metadata = {
  title: "From Idea to Live Product",
  description:
    "Launch Canvas is a premium website-building agency for everyone from non-technical founders to technical agencies.",
};

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <ProductPreviewSection />
      <FeaturesGridSection />
      <HowItWorksSection />
      <WhoItsForSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <FinalCtaSection />
    </>
  );
}
