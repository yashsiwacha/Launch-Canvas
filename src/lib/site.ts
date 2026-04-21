import type { PlanKey } from "@/lib/pricing";

export const siteConfig = {
  name: "Launch Canvas",
  url: "https://launchcanvas.ai",
  description:
    "Launch Canvas is a premium website-building agency for everyone from non-technical founders to technical agencies.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroStats = [
  { value: "120+", label: "Websites Delivered" },
  { value: "14 Days", label: "Typical First Launch" },
  { value: "4.9/5", label: "Client Satisfaction" },
];

export const coreFeatureCards = [
  {
    title: "Strategy to Sitemap",
    description:
      "We turn your goals into a clear site map, page structure, and conversion-focused project brief.",
  },
  {
    title: "Conversion-Focused UI Design",
    description:
      "Premium visual design and UX patterns crafted to convert visitors into qualified leads.",
  },
  {
    title: "Full-Stack Website Development",
    description:
      "Fast, scalable builds using modern frameworks, clean code, and reusable component systems.",
  },
  {
    title: "Fast Revision Cycles",
    description:
      "Structured feedback loops keep momentum high and reduce the back-and-forth typical of slow agencies.",
  },
  {
    title: "SEO + Performance Setup",
    description:
      "Technical SEO, speed optimization, and launch checks baked into every delivery.",
  },
  {
    title: "Agency White Label",
    description:
      "Partner-friendly white-label execution for agencies expanding delivery capacity.",
  },
] as const;

export const detailedFeatures = [
  {
    title: "Requirement to Website Delivery",
    description:
      "Share your scope and we handle planning, design, development, and launch-ready handoff.",
  },
  {
    title: "Dedicated Build Team",
    description:
      "A focused strategy, design, and engineering team aligned to your timeline and business goals.",
  },
  {
    title: "Code Ownership",
    description:
      "You receive complete source code and full ownership from day one.",
  },
  {
    title: "Transparent Scope and Milestones",
    description:
      "Clear project phases, delivery checkpoints, and proactive communication at every stage.",
  },
  {
    title: "Revisions and Maintenance",
    description:
      "Post-launch support for content updates, enhancements, and long-term growth.",
  },
  {
    title: "Deploy Anywhere",
    description:
      "Ship to Vercel, Netlify, AWS, Render, or your existing infrastructure with minimal setup.",
  },
] as const;

export const workflowSteps = [
  {
    title: "Discovery call",
    description:
      "We align on goals, audience, positioning, and technical requirements.",
  },
  {
    title: "Plan and design",
    description:
      "We deliver wireframes, visual direction, and a final execution roadmap.",
  },
  {
    title: "Build and QA",
    description:
      "Development and quality checks ensure responsive, reliable, launch-ready pages.",
  },
  {
    title: "Launch and support",
    description:
      "We publish, monitor, and refine with ongoing improvements after go-live.",
  },
] as const;

export const audienceCards = [
  {
    title: "Non-Technical Founders",
    description:
      "Get strategy, design, and development support without needing to manage technical complexity yourself.",
  },
  {
    title: "Freelancers",
    description:
      "Expand your delivery capacity with reliable implementation support and premium final output.",
  },
  {
    title: "Developers",
    description:
      "Offload front-end and marketing site execution so your team can focus on product features.",
  },
  {
    title: "Technical Agencies",
    description:
      "Scale client throughput with white-label website delivery while maintaining speed and quality.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Launch Canvas delivered a complete rebrand and website build in under three weeks with zero quality compromises.",
    name: "Nadia Rahman",
    role: "Founder, Nova Atelier",
  },
  {
    quote:
      "Their agency process is sharp, predictable, and incredibly fast. We had launch-ready pages in days.",
    name: "Marcus Lin",
    role: "CTO, Parallel North",
  },
  {
    quote:
      "We scaled client delivery with their white-label support and cut turnaround time by more than half.",
    name: "Ethan Cole",
    role: "Agency Lead, Brightframe",
  },
] as const;

export const pricingPlans = [
  {
    id: "starter" satisfies PlanKey,
    name: "Starter",
    cadence: "/mo",
    description: "For non-technical founders and solo builders launching quickly.",
    cta: "Start Building",
    highlighted: false,
    features: [
      "Single website workspace",
      "Guided launch setup",
      "Core SEO baseline",
      "Email support",
    ],
  },
  {
    id: "pro" satisfies PlanKey,
    name: "Pro",
    cadence: "/mo",
    description: "For teams that need faster iterations and deeper optimization.",
    cta: "Start Building",
    highlighted: true,
    features: [
      "Everything in Starter",
      "Advanced optimization tools",
      "Priority support",
      "Faster delivery queue",
    ],
  },
  {
    id: "agency" satisfies PlanKey,
    name: "Agency",
    cadence: "/month",
    description: "For technical agencies scaling client delivery with white-label support.",
    cta: "Book Demo",
    highlighted: false,
    features: [
      "Multi-client workspaces",
      "White-label delivery",
      "Dedicated partner success",
      "Monthly growth reviews",
    ],
  },
  {
    id: "enterprise" satisfies PlanKey,
    name: "Enterprise",
    cadence: "/mo",
    description: "For organizations requiring custom governance, compliance, and scale.",
    cta: "Book Demo",
    highlighted: false,
    features: [
      "Custom scope and staffing",
      "Advanced compliance support",
      "Multi-region deployment",
      "Strategic growth retainer",
    ],
  },
] as const;
