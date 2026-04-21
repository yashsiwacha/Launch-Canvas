import Link from "next/link";

import { navLinks, siteConfig } from "@/lib/site";

import { Container } from "../ui/container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-slate-950/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">{siteConfig.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            Premium website-building agency for startups, agencies, and fast-moving teams that need high-converting
            design, clean code, and rapid launch cycles.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/90">Navigation</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/90">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>
              <a className="transition hover:text-white" href="mailto:hello@launchcanvas.ai">
                hello@launchcanvas.ai
              </a>
            </li>
            <li>
              <a className="transition hover:text-white" href="https://x.com" target="_blank" rel="noreferrer">
                X / Twitter
              </a>
            </li>
            <li>
              <a
                className="transition hover:text-white"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="border-t border-white/10 py-5 text-xs text-slate-400">
        <p>{year} {siteConfig.name}. All rights reserved.</p>
      </Container>
    </footer>
  );
}
