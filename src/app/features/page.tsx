import type { Metadata } from "next";

import { FinalCtaSection } from "@/components/sections/home-sections";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { detailedFeatures } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Launch Canvas website agency services, from strategy and design to development, launch, and maintenance.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Website delivery services engineered for fast-moving teams."
        description="Launch Canvas combines strategy, design, development, and launch support in one focused agency workflow."
      />

      <section className="pb-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {detailedFeatures.map((feature) => (
              <article key={feature.title} className="rounded-3xl border border-white/15 bg-white/[0.03] p-6">
                <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-cyan-300/35 bg-cyan-300/10 p-8 sm:p-10">
            <h3 className="text-2xl font-semibold text-white">Need a custom website scope?</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
              Launch Canvas can adapt to your brand, conversion goals, technical stack, and launch timeline.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start Building</ButtonLink>
              <ButtonLink href="/contact?intent=demo" variant="secondary">
                Book Demo
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
