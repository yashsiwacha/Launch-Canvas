import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start your website project with Launch Canvas, whether you are a non-technical founder or a technical agency.",
};

type ContactPageProps = {
  searchParams: Promise<{
    intent?: string | string[];
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const intentParam = Array.isArray(params.intent) ? params.intent[0] : params.intent;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start Your Website Project"
        description="Tell us what you want to launch. Our agency team will share scope, timeline, and next steps for your level of technical depth."
      />

      <section className="pb-24">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <aside className="rounded-3xl border border-white/15 bg-white/[0.03] p-7 sm:p-8">
            <h2 className="text-2xl font-semibold text-white">Talk to us</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Whether you need your first site as a non-technical founder or ongoing white-label support as a technical agency, we can help you deliver faster.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              <li className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3">Response time: within 1 business day</li>
              <li className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3">Global support for distributed teams</li>
              <li className="rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3">Strategy, design, and development guidance</li>
            </ul>
          </aside>

          <ContactForm defaultIntent={intentParam} />
        </Container>
      </section>
    </>
  );
}
