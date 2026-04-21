import type { Metadata } from "next";

import { CheckoutPricingEngine } from "@/components/pricing/checkout-pricing-engine";
import { PageHero } from "@/components/sections/page-hero";
import { PricingCards } from "@/components/sections/pricing-cards";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Choose a Launch Canvas package with fair regional pricing based on local purchasing power.",
};

const faqs = [
  {
    question: "Do we own the final website code?",
    answer: "Yes. You receive complete source code ownership and can host it wherever you prefer.",
  },
  {
    question: "Can we scale from project work to monthly support?",
    answer: "Yes. Many teams begin with a one-time build and move to a recurring agency retainer.",
  },
  {
    question: "Is launch and post-launch support included?",
    answer:
      "Every plan includes launch support, with deeper maintenance and strategic guidance on higher tiers.",
  },
  {
    question: "How does regional pricing work?",
    answer:
      "Rates are localized by country and purchasing-power zone. Final checkout pricing is verified by card country, billing address, and tax location.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Flexible pricing for website projects at every stage."
        description="From startup launches to agency-scale delivery, Launch Canvas offers fair regional pricing with local-currency display."
      />

      <section className="pb-14">
        <Container>
          <PricingCards />

          <div className="mt-8">
            <CheckoutPricingEngine />
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/90">Enterprise Support</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Need multi-team delivery and custom governance?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Enterprise customers get tailored delivery workflows, compliance support, and strategic planning for
              long-term website operations.
            </p>
            <ButtonLink href="/contact?intent=demo" variant="secondary" className="mt-7">
              Talk to Sales
            </ButtonLink>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-7 sm:p-8">
            <h2 className="text-2xl font-semibold text-white">FAQ</h2>
            <div className="mt-5 space-y-5">
              {faqs.map((faq) => (
                <article key={faq.question}>
                  <h3 className="text-sm font-semibold text-slate-100">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
