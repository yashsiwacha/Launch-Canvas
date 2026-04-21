import type { ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 text-slate-950 shadow-[0_0_42px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_56px_rgba(56,189,248,0.45)]",
  secondary:
    "border border-white/25 bg-white/[0.04] text-white hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.09]",
  ghost: "text-slate-300 hover:text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-300",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
