/**
 * All site copy and configuration lives here.
 * Replace placeholders before launch — nothing below is a real client or result.
 */

export const site = {
  name: "NASJ MEDIA",
  shortName: "NASJ",
  description:
    "NASJ is a creative, media and growth company. We connect strategy, storytelling and performance into brands people choose.",
  /** TODO: replace with the real address. */
  email: "hello@yourdomain.com",
  /**
   * Social links render only when real URLs are added here, e.g.
   * { label: "Instagram", href: "https://instagram.com/nasjmedia" }
   */
  socials: [] as { label: string; href: string }[],
  /** TODO: set to the production domain (used for canonical URLs and Open Graph). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const principles = [
  {
    numeral: "i.",
    title: "Connected thinking",
    body: "Strategy and creative in the same room, from the first conversation.",
  },
  {
    numeral: "ii.",
    title: "Craft that performs",
    body: "Work made to be remembered, and measured against real business goals.",
  },
  {
    numeral: "iii.",
    title: "Built to travel",
    body: "Ideas designed to work across markets, platforms and languages.",
  },
];

export type ServiceVisual = "strategy" | "creative" | "media" | "growth";

export const services: {
  id: string;
  title: string;
  statement: string;
  summary: string;
  deliverables: string[];
  visual: ServiceVisual;
}[] = [
  {
    id: "strategy",
    title: "Strategy & Branding",
    statement: "Know who you are, who you're for, and why you win.",
    summary: "Positioning, identity and the plan that holds every campaign together.",
    deliverables: [
      "Brand positioning",
      "Visual & verbal identity",
      "Audience & market research",
      "Campaign architecture",
    ],
    visual: "strategy",
  },
  {
    id: "creative",
    title: "Creative & Content Production",
    statement: "Work people stop for, and remember.",
    summary: "Ideas, films and content crafted for the platforms where attention lives.",
    deliverables: [
      "Campaign concepts",
      "Brand films & video",
      "Short-form social content",
      "Photography & art direction",
    ],
    visual: "creative",
  },
  {
    id: "media",
    title: "Media & Campaigns",
    statement: "The right message, in front of the right people.",
    summary: "Paid media, creators and integrated launches, planned as one campaign.",
    deliverables: [
      "Media planning & buying",
      "Creator partnerships",
      "Integrated launches",
      "Campaign reporting",
    ],
    visual: "media",
  },
  {
    id: "growth",
    title: "Digital Growth",
    statement: "Attention, turned into customers.",
    summary: "Social growth, performance marketing and conversion, tracked to outcomes.",
    deliverables: [
      "Social growth & community",
      "Performance marketing",
      "Landing pages & conversion",
      "Analytics & testing",
    ],
    visual: "growth",
  },
];

/**
 * Conceptual projects — placeholders until real case studies are published.
 * Add `image: "/work/your-file.jpg"` (placed in /public/work) to show a visual.
 */
export const projects: {
  id: string;
  label: string;
  title: string;
  discipline: string;
  image?: string;
  aspect: string;
  width: string;
  offset?: string;
}[] = [
  {
    id: "concept-01",
    label: "Concept 01",
    title: "Brand launch film",
    discipline: "Creative & Content",
    aspect: "aspect-[4/5]",
    width: "w-[min(82vw,600px)] md:w-[40vw]",
  },
  {
    id: "concept-02",
    label: "Concept 02",
    title: "Creator-led product launch",
    discipline: "Media & Campaigns",
    aspect: "aspect-[3/4]",
    width: "w-[min(76vw,460px)] md:w-[30vw]",
    offset: "md:pt-24",
  },
  {
    id: "concept-03",
    label: "Concept 03",
    title: "Repositioning a heritage brand",
    discipline: "Strategy & Branding",
    aspect: "aspect-[16/11]",
    width: "w-[min(86vw,660px)] md:w-[44vw]",
  },
  {
    id: "concept-04",
    label: "Concept 04",
    title: "Always-on growth engine",
    discipline: "Digital Growth",
    aspect: "aspect-[4/5]",
    width: "w-[min(76vw,460px)] md:w-[30vw]",
    offset: "md:pt-16",
  },
];

export const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We start by listening: your business, your audience, your market, and the gap only you can fill.",
  },
  {
    n: "02",
    title: "Strategize",
    body: "We decide where to play and how to win, then shape it into positioning, a creative direction and a plan.",
  },
  {
    n: "03",
    title: "Create",
    body: "We make the work: identities, films, content and campaigns, crafted to be noticed and built to perform.",
  },
  {
    n: "04",
    title: "Amplify",
    body: "We put it in front of the right people through media, creators and growth channels, then keep improving what works.",
  },
] as const;

export const marqueeWords = [
  { word: "Strategy", serif: false },
  { word: "Story", serif: true },
  { word: "Media", serif: false },
  { word: "Craft", serif: true },
  { word: "Growth", serif: false },
];
