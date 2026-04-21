import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Launch Canvas helps everyone from non-technical founders to technical agencies launch premium websites faster.",
};

const principles = [
  {
    title: "Speed with quality",
    description: "Rapid delivery should still produce maintainable architecture and premium user experience.",
  },
  {
    title: "Client ownership",
    description: "Clients should always own and control their full codebase, assets, and deployment strategy.",
  },
  {
    title: "Process-driven delivery",
    description: "Clear milestones, communication, and accountability are non-negotiable for agency work.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Launch Canvas"
        title="Helping teams launch better websites, faster."
        description="We built Launch Canvas to remove slow agency bottlenecks and deliver premium website outcomes for every level of technical experience."
      />

      <section className="pb-24">
        <Container className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <article className="rounded-3xl border border-white/15 bg-white/[0.03] p-7 sm:p-9">
            <h2 className="text-2xl font-semibold text-white">Our Story</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Launch Canvas started with one frustration: ambitious teams needed high-quality websites, but traditional
              agency timelines and process friction kept slowing launches down.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Today, non-technical founders, freelancers, developers, and technical agencies trust Launch Canvas for faster web
              delivery, cleaner execution, and polished, high-converting digital experiences.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start Building</ButtonLink>
              <ButtonLink href="/features" variant="secondary">
                Explore Features
              </ButtonLink>
            </div>
          </article>

          <aside className="rounded-3xl border border-cyan-300/35 bg-cyan-300/10 p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">Mission</p>
            <p className="mt-4 text-sm leading-7 text-slate-100 sm:text-base">
              Make premium website delivery dramatically faster through strategic planning, modern development, and a
              dependable agency process.
            </p>
          </aside>
        </Container>

        <Container className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((principle) => (
            <article key={principle.title} className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
              <h3 className="text-lg font-semibold text-white">{principle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{principle.description}</p>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
