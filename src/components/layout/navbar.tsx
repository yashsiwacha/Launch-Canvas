"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

import { ButtonLink } from "../ui/button-link";
import { Container } from "../ui/container";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-3" onClick={closeMenu}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/50 bg-cyan-300/15 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-200" />
          </span>
          <span className="font-[family-name:var(--font-sora)] text-lg font-semibold tracking-wide text-white transition group-hover:text-cyan-100">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition",
                  isActive ? "text-cyan-200" : "text-slate-300 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href="/contact?intent=demo" variant="secondary">
            Book Demo
          </ButtonLink>
          <ButtonLink href="/contact">Start Building</ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </Container>

      {menuOpen ? (
        <div className="border-t border-white/10 bg-slate-950/95 md:hidden">
          <Container className="space-y-5 py-5">
            <nav className="grid gap-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition",
                      isActive
                        ? "bg-cyan-400/10 text-cyan-200"
                        : "text-slate-200 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="grid gap-3">
              <ButtonLink href="/contact" className="w-full" variant="primary">
                Start Building
              </ButtonLink>
              <ButtonLink href="/contact?intent=demo" className="w-full" variant="secondary">
                Book Demo
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
