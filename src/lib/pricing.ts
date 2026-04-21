export type PricingZone = "A" | "B" | "C" | "D";

export type PlanKey = "starter" | "pro" | "agency" | "enterprise";

export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "JPY";

export type CountrySignalSource =
  | "billing_country"
  | "card_country"
  | "tax_country"
  | "ip_country"
  | "detected_country"
  | "default";

export type QuoteVerificationStatus = "verified" | "review" | "estimate";

const DEFAULT_COUNTRY_CODE = "ZZ";

type CountryEntry = {
  code: string;
  name: string;
};

const zoneCountryEntries: Record<PricingZone, CountryEntry[]> = {
  A: [
    { code: "US", name: "United States" },
    { code: "CA", name: "Canada" },
    { code: "GB", name: "United Kingdom" },
    { code: "DE", name: "Germany" },
    { code: "NL", name: "Netherlands" },
    { code: "AU", name: "Australia" },
    { code: "CH", name: "Switzerland" },
    { code: "SG", name: "Singapore" },
    { code: "SE", name: "Sweden" },
    { code: "NO", name: "Norway" },
    { code: "DK", name: "Denmark" },
    { code: "FI", name: "Finland" },
    { code: "IS", name: "Iceland" },
  ],
  B: [
    { code: "ES", name: "Spain" },
    { code: "IT", name: "Italy" },
    { code: "PT", name: "Portugal" },
    { code: "KR", name: "South Korea" },
    { code: "JP", name: "Japan" },
    { code: "AE", name: "United Arab Emirates" },
    { code: "SA", name: "Saudi Arabia" },
  ],
  C: [
    { code: "IN", name: "India" },
    { code: "BR", name: "Brazil" },
    { code: "MX", name: "Mexico" },
    { code: "TR", name: "Turkey" },
    { code: "ZA", name: "South Africa" },
    { code: "ID", name: "Indonesia" },
    { code: "TH", name: "Thailand" },
  ],
  D: [
    { code: "PK", name: "Pakistan" },
    { code: "BD", name: "Bangladesh" },
    { code: "NG", name: "Nigeria" },
    { code: "KE", name: "Kenya" },
    { code: "EG", name: "Egypt" },
  ],
};

const zonePricesUsd: Record<PricingZone, Record<PlanKey, number | null>> = {
  A: {
    starter: 19,
    pro: 49,
    agency: 149,
    enterprise: 499,
  },
  B: {
    starter: 15,
    pro: 39,
    agency: 119,
    enterprise: 399,
  },
  C: {
    starter: 9,
    pro: 24,
    agency: 69,
    enterprise: 249,
  },
  D: {
    starter: 5,
    pro: 14,
    agency: 39,
    enterprise: null,
  },
};

const indiaRecommendedPricingInr: Record<PlanKey, number | null> = {
  starter: 699,
  pro: 1999,
  agency: 5999,
  enterprise: 19999,
};

const euroCountryCodes = new Set(["DE", "NL", "ES", "IT", "PT"]);

const fxFromUsd: Record<Exclude<CurrencyCode, "USD" | "INR">, number> = {
  EUR: 0.92,
  GBP: 0.79,
  JPY: 150,
};

const localeByCurrency: Record<CurrencyCode, string> = {
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
  INR: "en-IN",
  JPY: "ja-JP",
};

const zoneMultipliers: Record<PricingZone, string> = {
  A: "100%",
  B: "80%",
  C: "50%",
  D: "30%",
};

const zoneDescriptions: Record<PricingZone, string> = {
  A: "High purchasing power",
  B: "Upper middle income",
  C: "Price-sensitive growth markets",
  D: "Emerging markets",
};

const countryZoneMap = new Map<string, PricingZone>();
const countryNameMap = new Map<string, string>();

for (const [zone, countries] of Object.entries(zoneCountryEntries) as Array<[PricingZone, CountryEntry[]]>) {
  for (const country of countries) {
    countryZoneMap.set(country.code, zone);
    countryNameMap.set(country.code, country.name);
  }
}

export const countryOptions = (Object.values(zoneCountryEntries)
  .flat()
  .sort((left, right) => left.name.localeCompare(right.name, "en"))) as CountryEntry[];

export const pricingZonePolicy = (Object.keys(zoneDescriptions) as PricingZone[]).map((zone) => ({
  zone,
  description: zoneDescriptions[zone],
  multiplier: zoneMultipliers[zone],
}));

export type RegionalPlanPrice = {
  countryCode: string;
  countryName: string;
  zone: PricingZone;
  currency: CurrencyCode;
  amount: number | null;
  plus: boolean;
};

export type CheckoutQuoteInput = {
  plan: PlanKey;
  detectedCountry?: string | null;
  billingCountry?: string | null;
  cardCountry?: string | null;
  taxCountry?: string | null;
  ipCountry?: string | null;
};

export type CheckoutQuoteResult = {
  plan: PlanKey;
  pricingCountryCode: string;
  pricingCountryName: string;
  pricingCountrySource: CountrySignalSource;
  zone: PricingZone;
  currency: CurrencyCode;
  amount: number | null;
  priceLabel: string;
  verificationStatus: QuoteVerificationStatus;
  reviewReasons: string[];
  normalizedSignals: {
    detectedCountry: string | null;
    billingCountry: string | null;
    cardCountry: string | null;
    taxCountry: string | null;
    ipCountry: string | null;
  };
};

const planKeys: readonly PlanKey[] = ["starter", "pro", "agency", "enterprise"];

function normalizeCountryCode(countryCode?: string | null): string {
  if (!countryCode) {
    return DEFAULT_COUNTRY_CODE;
  }

  return countryCode.trim().toUpperCase();
}

export function toOptionalCountryCode(countryCode?: string | null): string | null {
  if (!countryCode) {
    return null;
  }

  const normalizedCountryCode = countryCode.trim().toUpperCase();

  if (!/^[A-Z]{2}$/.test(normalizedCountryCode)) {
    return null;
  }

  return normalizedCountryCode;
}

export function isPlanKey(value: string): value is PlanKey {
  return planKeys.includes(value as PlanKey);
}

function toCurrencyAmount(usdAmount: number, currency: CurrencyCode): number {
  if (currency === "USD") {
    return usdAmount;
  }

  if (currency === "INR") {
    return Math.round(usdAmount * 84);
  }

  const convertedAmount = usdAmount * fxFromUsd[currency];

  if (currency === "JPY") {
    return Math.round(convertedAmount / 10) * 10;
  }

  return Math.round(convertedAmount);
}

export function getZoneForCountry(countryCode?: string | null): PricingZone {
  const normalizedCountryCode = normalizeCountryCode(countryCode);

  return countryZoneMap.get(normalizedCountryCode) ?? "C";
}

export function getCountryName(countryCode?: string | null): string {
  const normalizedCountryCode = normalizeCountryCode(countryCode);

  return countryNameMap.get(normalizedCountryCode) ?? "International";
}

export function getCurrencyForCountry(countryCode?: string | null): CurrencyCode {
  const normalizedCountryCode = normalizeCountryCode(countryCode);

  if (normalizedCountryCode === "IN") {
    return "INR";
  }

  if (normalizedCountryCode === "GB") {
    return "GBP";
  }

  if (normalizedCountryCode === "JP") {
    return "JPY";
  }

  if (euroCountryCodes.has(normalizedCountryCode)) {
    return "EUR";
  }

  return "USD";
}

export function getRegionalPlanPrice(plan: PlanKey, countryCode?: string | null): RegionalPlanPrice {
  const normalizedCountryCode = normalizeCountryCode(countryCode);
  const zone = getZoneForCountry(normalizedCountryCode);
  const countryName = getCountryName(normalizedCountryCode);

  if (normalizedCountryCode === "IN") {
    return {
      countryCode: normalizedCountryCode,
      countryName,
      zone,
      currency: "INR",
      amount: indiaRecommendedPricingInr[plan],
      plus: plan === "enterprise",
    };
  }

  const currency = getCurrencyForCountry(normalizedCountryCode);
  const usdAmount = zonePricesUsd[zone][plan];

  return {
    countryCode: normalizedCountryCode,
    countryName,
    zone,
    currency,
    amount: usdAmount === null ? null : toCurrencyAmount(usdAmount, currency),
    plus: plan === "enterprise" && usdAmount !== null,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  return new Intl.NumberFormat(localeByCurrency[currency], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getPriceLabel(plan: PlanKey, countryCode?: string | null): string {
  const regionalPrice = getRegionalPlanPrice(plan, countryCode);

  if (regionalPrice.amount === null) {
    return "Custom";
  }

  return `${formatMoney(regionalPrice.amount, regionalPrice.currency)}${regionalPrice.plus ? "+" : ""}`;
}

export function buildCheckoutQuote(input: CheckoutQuoteInput): CheckoutQuoteResult {
  const normalizedSignals = {
    detectedCountry: toOptionalCountryCode(input.detectedCountry),
    billingCountry: toOptionalCountryCode(input.billingCountry),
    cardCountry: toOptionalCountryCode(input.cardCountry),
    taxCountry: toOptionalCountryCode(input.taxCountry),
    ipCountry: toOptionalCountryCode(input.ipCountry),
  };

  const resolutionOrder: Array<[CountrySignalSource, string | null]> = [
    ["billing_country", normalizedSignals.billingCountry],
    ["card_country", normalizedSignals.cardCountry],
    ["tax_country", normalizedSignals.taxCountry],
    ["ip_country", normalizedSignals.ipCountry],
    ["detected_country", normalizedSignals.detectedCountry],
    ["default", DEFAULT_COUNTRY_CODE],
  ];

  let pricingCountrySource: CountrySignalSource = "default";
  let pricingCountryCode = DEFAULT_COUNTRY_CODE;

  for (const [source, countryCode] of resolutionOrder) {
    if (countryCode) {
      pricingCountrySource = source;
      pricingCountryCode = countryCode;
      break;
    }
  }

  const reviewReasons: string[] = [];

  if (!normalizedSignals.billingCountry) {
    reviewReasons.push("Billing country missing. Quote is an estimate until checkout.");
  }

  if (
    normalizedSignals.billingCountry &&
    normalizedSignals.cardCountry &&
    normalizedSignals.billingCountry !== normalizedSignals.cardCountry
  ) {
    reviewReasons.push("Billing country and card country do not match.");
  }

  if (
    normalizedSignals.billingCountry &&
    normalizedSignals.taxCountry &&
    normalizedSignals.billingCountry !== normalizedSignals.taxCountry
  ) {
    reviewReasons.push("Billing country and tax location do not match.");
  }

  if (
    normalizedSignals.billingCountry &&
    normalizedSignals.detectedCountry &&
    normalizedSignals.billingCountry !== normalizedSignals.detectedCountry
  ) {
    reviewReasons.push("Detected region differs from billing country. Billing country pricing will be charged.");
  }

  if (
    normalizedSignals.billingCountry &&
    normalizedSignals.ipCountry &&
    normalizedSignals.billingCountry !== normalizedSignals.ipCountry
  ) {
    reviewReasons.push("IP region differs from billing country.");
  }

  const regionalPrice = getRegionalPlanPrice(input.plan, pricingCountryCode);

  let verificationStatus: QuoteVerificationStatus = "verified";

  if (!normalizedSignals.billingCountry) {
    verificationStatus = "estimate";
  } else if (reviewReasons.length > 0) {
    verificationStatus = "review";
  }

  return {
    plan: input.plan,
    pricingCountryCode,
    pricingCountryName: getCountryName(pricingCountryCode),
    pricingCountrySource,
    zone: regionalPrice.zone,
    currency: regionalPrice.currency,
    amount: regionalPrice.amount,
    priceLabel: getPriceLabel(input.plan, pricingCountryCode),
    verificationStatus,
    reviewReasons,
    normalizedSignals,
  };
}

function extractCountryCodeFromLocale(locale: string): string | null {
  const parts = locale.split(/[-_]/);
  const candidate = parts[parts.length - 1]?.toUpperCase();

  if (!candidate || !/^[A-Z]{2}$/.test(candidate)) {
    return null;
  }

  return candidate;
}

export function detectCountryFromLocales(locales: readonly string[]): string | null {
  for (const locale of locales) {
    const countryCode = extractCountryCodeFromLocale(locale);

    if (countryCode) {
      return countryCode;
    }
  }

  return null;
}

export function detectCountryFromTimeZone(timeZone?: string): string | null {
  if (!timeZone) {
    return null;
  }

  const zoneMap: Record<string, string> = {
    "Asia/Kolkata": "IN",
    "Asia/Calcutta": "IN",
    "Europe/London": "GB",
    "Europe/Berlin": "DE",
    "Europe/Amsterdam": "NL",
    "Europe/Madrid": "ES",
    "Europe/Rome": "IT",
    "America/New_York": "US",
    "America/Los_Angeles": "US",
    "America/Chicago": "US",
    "America/Toronto": "CA",
    "Australia/Sydney": "AU",
    "Australia/Melbourne": "AU",
    "Asia/Tokyo": "JP",
    "America/Sao_Paulo": "BR",
    "America/Mexico_City": "MX",
    "Asia/Jakarta": "ID",
    "Africa/Johannesburg": "ZA",
    "Africa/Lagos": "NG",
  };

  const countryCode = zoneMap[timeZone];

  return countryCode ?? null;
}
