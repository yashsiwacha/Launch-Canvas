import { audienceCards, coreFeatureCards, heroStats, testimonials, workflowSteps } from "@/lib/site";

import { ButtonLink } from "../ui/button-link";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";
import { PricingCards } from "./pricing-cards";

export function HomeHeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pt-24">
      <Container className="relative">
        <div className="animate-fade-up rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900/75 to-slate-950/80 p-8 shadow-[0_0_90px_rgba(34,211,238,0.12)] sm:p-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/90">
            Premium Website Building Agency
          </p>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            From Idea to Live Product.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            Launch Canvas plans, designs, and builds high-converting websites for everyone from non-technical founders to technical agencies.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start Building</ButtonLink>
            <ButtonLink href="/contact?intent=demo" variant="secondary">
              Book Demo
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            {heroStats.map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ProductPreviewSection() {
  return (
    <section className="py-20" id="product-preview">
      <Container>
        <SectionHeading
          eyebrow="Delivery Preview"
          title="Built by a senior web team, delivered with startup speed."
          description="From strategy and UI design to development and launch, every project follows a proven agency workflow."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <article className="animate-fade-up rounded-3xl border border-white/15 bg-white/[0.03] p-6 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Build Timeline</p>
            <ol className="mt-5 space-y-4 text-sm text-slate-200">
              <li className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                Discovery call and scope definition completed with clear milestones.
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                UI design and development delivered responsive pages aligned to your brand.
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                Quality assurance, performance checks, and launch support completed.
              </li>
            </ol>
          </article>
          <article className="animate-fade-up-delay-1 rounded-3xl border border-cyan-300/30 bg-slate-950 p-6 font-mono text-xs leading-6 text-slate-200 lg:col-span-2">
            <p className="mb-4 text-cyan-200">project.launch-canvas()</p>
            <pre className="overflow-x-auto whitespace-pre-wrap">
{`brief: "Premium SaaS website"
timeline: "2-3 weeks"
deliverables: [
  "Brand-aligned UI design",
  "Responsive page development",
  "SEO and speed optimization",
  "Launch and handover"
]
output: "Live production website"
status: "complete"`}
            </pre>
          </article>
        </div>
      </Container>
    </section>
  );
}

export function FeaturesGridSection() {
  return (
    <section className="py-20" id="features">
      <Container>
        <SectionHeading
          eyebrow="Agency Services"
          title="Everything needed to launch a high-converting website."
          description="A complete strategy, design, and development service built for speed and quality."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreFeatureCards.map((feature, index) => (
            <article
              key={feature.title}
              className="group rounded-3xl border border-white/15 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/40 hover:bg-white/[0.05]"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="py-20" id="how-it-works">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="A clear path from brief to launch."
          description="Our agency process keeps delivery transparent, predictable, and fast."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Step {index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhoItsForSection() {
  return (
    <section className="py-20" id="audience">
      <Container>
        <SectionHeading
          eyebrow="Who It Is For"
          title="Built for everyone who needs a high-performing website."
          description="From non-technical founders launching their first site to technical agencies scaling delivery, Launch Canvas adapts to your workflow."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {audienceCards.map((audience) => (
            <article key={audience.title} className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
              <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">{audience.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{audience.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by teams that need websites that perform."
          description="Launch Canvas helps non-technical founders, freelancers, developers, and agencies launch polished digital experiences quickly."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-3xl border border-white/15 bg-white/[0.03] p-6">
              <p className="text-sm leading-7 text-slate-200">&quot;{testimonial.quote}&quot;</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                <p className="text-xs text-slate-400">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PricingPreviewSection() {
  return (
    <section className="py-20" id="pricing">
      <Container>
        <SectionHeading
          eyebrow="Pricing Preview"
          title="Simple plans for one-off projects and ongoing delivery."
          description="Choose the package that matches your scope, pace, and support needs."
        />
        <div className="mt-10">
          <PricingCards preview />
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/pricing" variant="secondary">
            View Full Pricing
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="pb-24 pt-20">
      <Container>
        <div className="rounded-3xl border border-cyan-300/35 bg-gradient-to-r from-cyan-500/20 via-sky-500/15 to-indigo-500/20 p-8 text-center sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Ready To Launch</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-semibold text-white sm:text-4xl">
            Launch your next high-performing website with Launch Canvas.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            Start building now or book a strategy call, whether you are a non-technical founder, freelancer, or technical agency.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Start Building</ButtonLink>
            <ButtonLink href="/contact?intent=demo" variant="secondary">
              Book Demo
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
