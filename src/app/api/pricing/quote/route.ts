import { headers } from "next/headers";

import { buildCheckoutQuote, isPlanKey, toOptionalCountryCode, type PlanKey } from "@/lib/pricing";
import { pricingPlans } from "@/lib/site";

type QuotePayload = {
  plan?: string;
  detectedCountry?: string;
  billingCountry?: string;
  cardCountry?: string;
  taxCountry?: string;
  ipCountry?: string;
};

function getPlanMeta(plan: PlanKey) {
  const planData = pricingPlans.find((item) => item.id === plan);

  return {
    name: planData?.name ?? plan,
    cadence: planData?.cadence ?? "/mo",
  };
}

export async function POST(request: Request) {
  let payload: QuotePayload;

  try {
    payload = (await request.json()) as QuotePayload;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const submittedPlan = payload.plan?.toLowerCase();

  if (!submittedPlan || !isPlanKey(submittedPlan)) {
    return Response.json({ error: "Invalid or missing plan." }, { status: 400 });
  }

  const headersList = await headers();
  const ipCountryFromHeaders =
    toOptionalCountryCode(headersList.get("x-vercel-ip-country")) ??
    toOptionalCountryCode(headersList.get("cf-ipcountry"));

  const quote = buildCheckoutQuote({
    plan: submittedPlan,
    detectedCountry: payload.detectedCountry,
    billingCountry: payload.billingCountry,
    cardCountry: payload.cardCountry,
    taxCountry: payload.taxCountry,
    ipCountry: ipCountryFromHeaders ?? payload.ipCountry,
  });

  const planMeta = getPlanMeta(submittedPlan);

  return Response.json({
    quote: {
      ...quote,
      planName: planMeta.name,
      cadence: planMeta.cadence,
    },
    policy: {
      precedence: [
        "billing_country",
        "card_country",
        "tax_country",
        "ip_country",
        "detected_country",
        "default",
      ],
      finalChargeRule: "Final charge is based on billing country when available.",
      antiAbuse: "Card country, billing country, and tax location are cross-checked. IP is secondary.",
    },
  });
}
