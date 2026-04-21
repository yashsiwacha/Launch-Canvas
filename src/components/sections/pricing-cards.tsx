"use client";

import { useEffect, useMemo, useState } from "react";

import {
  detectCountryFromLocales,
  detectCountryFromTimeZone,
  getCountryName,
  getPriceLabel,
  getRegionalPlanPrice,
  getZoneForCountry,
  pricingZonePolicy,
} from "@/lib/pricing";
import { pricingPlans } from "@/lib/site";
import { cn } from "@/lib/utils";

import { ButtonLink } from "../ui/button-link";

type PricingCardsProps = {
  preview?: boolean;
  className?: string;
};

export function PricingCards({ preview = false, className }: PricingCardsProps) {
  const [detectedCountryCode, setDetectedCountryCode] = useState("ZZ");

  useEffect(() => {
    const detectedByLocale = detectCountryFromLocales(navigator.languages ?? [navigator.language]);
    const detectedByTimeZone = detectCountryFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const countryCode = detectedByLocale ?? detectedByTimeZone ?? "ZZ";

    const timer = window.setTimeout(() => {
      setDetectedCountryCode(countryCode);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const selectedCountryName = useMemo(() => getCountryName(detectedCountryCode), [detectedCountryCode]);
  const selectedZone = useMemo(() => getZoneForCountry(detectedCountryCode), [detectedCountryCode]);
  const zonePolicy = useMemo(
    () => pricingZonePolicy.find((zone) => zone.zone === selectedZone),
    [selectedZone],
  );

  const plans = preview ? pricingPlans.slice(0, 3) : pricingPlans;

  return (
    <div className={className}>
      <p className="mb-4 text-xs text-slate-400">
        Auto-detected regional estimate for {selectedCountryName} (Zone {selectedZone}: {zonePolicy?.description.toLowerCase()}, {zonePolicy?.multiplier} baseline).
        Final checkout pricing is verified using billing country.
      </p>

      <div className={cn("grid gap-6 lg:grid-cols-4", preview && "lg:grid-cols-3")}>
        {plans.map((plan) => {
          const href = plan.cta === "Book Demo" ? "/contact?intent=demo" : "/contact";
          const displayPrice = getPriceLabel(plan.id, detectedCountryCode);
          const regionalPlan = getRegionalPlanPrice(plan.id, detectedCountryCode);

          return (
            <article
              key={plan.name}
              className={cn(
                "relative rounded-3xl border p-6",
                plan.highlighted
                  ? "border-cyan-300/70 bg-cyan-300/10 shadow-[0_0_50px_rgba(34,211,238,0.24)]"
                  : "border-white/15 bg-white/[0.03]",
              )}
            >
              {plan.highlighted ? (
                <span className="absolute right-4 top-4 rounded-full border border-cyan-200/70 bg-cyan-200/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100">
                  Most Popular
                </span>
              ) : null}
              <p className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">{plan.name}</p>
              <div className="mt-3 flex items-end gap-1 text-white">
                <span className="text-4xl font-semibold leading-none">{displayPrice}</span>
                {plan.cadence && regionalPlan.amount !== null ? <span className="pb-1 text-sm text-slate-300">{plan.cadence}</span> : null}
              </div>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={href}
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {plan.cta}
              </ButtonLink>
            </article>
          );
        })}
      </div>

      {!preview ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/45 p-4 text-xs leading-6 text-slate-300">
          <p>
            Fair pricing model: Zone A 100%, Zone B 80%, Zone C 50%, Zone D 30%.
          </p>
          <p className="mt-1 text-slate-400">
            Anti-abuse policy: final checkout pricing is verified using card country, billing address, and tax location.
            IP region is used as a secondary signal.
          </p>
        </div>
      ) : null}
    </div>
  );
}
