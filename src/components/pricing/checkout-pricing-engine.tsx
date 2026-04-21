"use client";

import { useEffect, useState } from "react";

import {
  detectCountryFromLocales,
  detectCountryFromTimeZone,
  getCountryName,
  getZoneForCountry,
  type PlanKey,
  type QuoteVerificationStatus,
} from "@/lib/pricing";
import { pricingPlans } from "@/lib/site";

type QuoteResponse = {
  quote: {
    plan: PlanKey;
    planName: string;
    cadence: string;
    priceLabel: string;
    pricingCountryCode: string;
    pricingCountryName: string;
    pricingCountrySource: string;
    zone: string;
    verificationStatus: QuoteVerificationStatus;
    reviewReasons: string[];
  };
  policy: {
    finalChargeRule: string;
    antiAbuse: string;
  };
};

function statusClasses(status: QuoteVerificationStatus): string {
  if (status === "verified") {
    return "border-emerald-300/35 bg-emerald-300/15 text-emerald-100";
  }

  if (status === "review") {
    return "border-amber-300/35 bg-amber-300/15 text-amber-100";
  }

  return "border-sky-300/35 bg-sky-300/15 text-sky-100";
}

export function CheckoutPricingEngine() {
  const [plan, setPlan] = useState<PlanKey>("pro");
  const [detectedCountry, setDetectedCountry] = useState("ZZ");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [quoteResponse, setQuoteResponse] = useState<QuoteResponse | null>(null);

  async function requestQuote(nextPlan: PlanKey, nextDetectedCountry: string) {
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/pricing/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan: nextPlan,
          detectedCountry: nextDetectedCountry,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to fetch pricing quote.");
      }

      const data = (await response.json()) as QuoteResponse;
      setQuoteResponse(data);
    } catch {
      setErrorMessage("Could not calculate quote right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    const detectedByLocale = detectCountryFromLocales(navigator.languages ?? [navigator.language]);
    const detectedByTimeZone = detectCountryFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const countryCode = detectedByLocale ?? detectedByTimeZone ?? "ZZ";

    const timer = window.setTimeout(() => {
      setDetectedCountry(countryCode);
      void requestQuote("pro", countryCode);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Checkout Pricing Engine</p>
        <h2 className="text-2xl font-semibold text-white">Server-verified final charge preview</h2>
        <p className="text-sm leading-6 text-slate-300">
          Pricing zone is auto-detected from your device locale and region signals. Final checkout still verifies
          billing country for anti-abuse protection.
        </p>
        <p className="text-xs text-slate-400">
          Auto-detected zone: {getCountryName(detectedCountry)} (Zone {getZoneForCountry(detectedCountry)}).
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-200">
          Plan
          <select
            value={plan}
            onChange={(event) => {
              const nextPlan = event.target.value as PlanKey;
              setPlan(nextPlan);
              void requestQuote(nextPlan, detectedCountry);
            }}
            className="h-11 rounded-xl border border-white/15 bg-slate-900/70 px-4 text-sm text-white outline-none transition focus:border-cyan-300/60"
          >
            {pricingPlans.map((planOption) => (
              <option key={planOption.id} value={planOption.id}>
                {planOption.name}
              </option>
            ))}
          </select>
        </label>

        <div className="sm:col-span-1">
          <button
            type="button"
            onClick={() => void requestQuote(plan, detectedCountry)}
            disabled={isSubmitting}
            className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-6 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Refreshing..." : "Refresh Auto Quote"}
          </button>
        </div>
      </div>

      {errorMessage ? (
        <p className="mt-4 rounded-xl border border-rose-300/40 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">
          {errorMessage}
        </p>
      ) : null}

      {quoteResponse ? (
        <div className="mt-6 rounded-2xl border border-white/15 bg-slate-900/55 p-5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xl font-semibold text-white">
              {quoteResponse.quote.planName}: {quoteResponse.quote.priceLabel}
              {quoteResponse.quote.priceLabel !== "Custom" ? quoteResponse.quote.cadence : ""}
            </p>
            <span
              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${statusClasses(
                quoteResponse.quote.verificationStatus,
              )}`}
            >
              {quoteResponse.quote.verificationStatus}
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-300">
            Pricing country: {quoteResponse.quote.pricingCountryName} ({quoteResponse.quote.pricingCountryCode}) from{" "}
            {quoteResponse.quote.pricingCountrySource.replaceAll("_", " ")}. Zone {quoteResponse.quote.zone}.
          </p>

          {quoteResponse.quote.reviewReasons.length > 0 ? (
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {quoteResponse.quote.reviewReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <p className="mt-3 text-xs text-slate-400">{quoteResponse.policy.finalChargeRule}</p>
          <p className="mt-1 text-xs text-slate-400">{quoteResponse.policy.antiAbuse}</p>
        </div>
      ) : null}
    </section>
  );
}
