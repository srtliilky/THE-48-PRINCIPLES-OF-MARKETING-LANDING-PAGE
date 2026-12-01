// Single source of truth for commerce facts and copy.
// Every purchase CTA reads CHECKOUT_URL from here — never inline the URL.

export const CHECKOUT_URL = "https://www.paypal.com/ncp/payment/NWM865PWRXRUJ";

export const BOOK = {
  title: "The 48 Principles of Marketing",
  subtitle: "Psychology, Attention, Influence & Branding",
  author: "Zakai Giddens",
  format: "Digital e-book",
  cover: "/images/cover-front.jpg",
  coverWidth: 832,
  coverHeight: 1296,
} as const;

export const OFFER = {
  campaign: "Holiday Pre-Order Sale",
  original: "$19.99",
  sale: "$9.99",
  discount: "50% Off",
  releaseDate: "February 15, 2027",
} as const;

export const NAV = [
  { id: "positioning", label: "Approach" },
  { id: "reasons", label: "Reasons" },
  { id: "parts", label: "Four Parts" },
  { id: "book", label: "The Book" },
  { id: "faq", label: "FAQ" },
] as const;

export type Differentiator = { head: string; joiner: string; tail?: string; struck?: boolean; desc: string };

export const DIFFERENTIATORS: Differentiator[] = [
  { head: "Psychology", joiner: "over", tail: "tricks", struck: true, desc: "Understand why consumers buy — not just which buttons to press." },
  { head: "Principles", joiner: "over", tail: "trends", struck: true, desc: "Learn concepts that extend beyond any individual platform." },
  { head: "Strategy", joiner: "meets", tail: "execution", desc: "Connect marketing thinking with practical application." },
  { head: "The complete", joiner: "marketing", tail: "journey", desc: "Understand four interconnected stages as one system." },
  { head: "Theory", joiner: "meets", tail: "application", desc: "Connect psychological concepts with real business strategy." },
];

export const REASONS: { title: string; desc: string }[] = [
  { title: "Understand Why People Buy", desc: "Every purchase starts with a feeling, then finds a reason. Learn to see both." },
  { title: "Learn the Psychology Behind Consumer Behavior", desc: "Identity, belief and perception drive choices long before logic shows up." },
  { title: "Capture Attention in a Distracted World", desc: "Attention is the scarcest resource online. Learn how to earn it, not beg for it." },
  { title: "Build Brands People Remember", desc: "Memorable brands aren't louder. They're clearer, sharper, and more distinct." },
  { title: "Master the Art of Persuasion", desc: "Move people ethically, with framing, trust and timing that feel natural." },
  { title: "Turn Attention Into Customers", desc: "Views mean nothing without conversion. Bridge the gap between interest and action." },
  { title: "Build Marketing Systems That Compound", desc: "Stop starting from zero. Build assets that get stronger every month." },
  { title: "Develop Principles That Outlast Trends", desc: "Platforms change. Human nature doesn't. Learn what stays true." },
];

export type Part = { numeral: string; name: string; sub: string; topics: string[] };

export const PARTS: Part[] = [
  {
    numeral: "I",
    name: "Understand",
    sub: "The Psychology of Human Behavior & Market Positioning",
    topics: ["Human desires", "Identity", "Perception", "Consumer behavior", "Motivation", "Purchasing decisions", "Positioning"],
  },
  {
    numeral: "II",
    name: "Attract",
    sub: "Attention, Advertising, Storytelling & Distribution",
    topics: ["Creative strategy", "Storytelling", "Hooks", "Advertising", "Attention economics", "Distribution"],
  },
  {
    numeral: "III",
    name: "Convert",
    sub: "Persuasion, Offers, Pricing & Marketing Systems",
    topics: ["Customer trust", "Persuasion", "Offers", "Pricing psychology", "Conversion", "Funnels", "Automation"],
  },
  {
    numeral: "IV",
    name: "Compound",
    sub: "Retention, Distribution Leverage & Sustainable Growth",
    topics: ["Retention", "Customer lifetime value", "Business economics", "Owned audiences", "Competitive advantage", "Sustainable growth"],
  },
];

export const CURRICULUM = [
  "Consumer psychology",
  "Market positioning",
  "Human behavior",
  "Attention & storytelling",
  "Advertising",
  "Persuasion",
  "Branding",
  "Creative execution",
  "Conversion",
  "Sustainable growth",
];

// Facts below come from the existing, approved pre-order copy. Do not change without the author.
export const FAQS: [string, string][] = [
  ["When do I receive the book?", "The complete digital edition of The 48 Principles of Marketing will be delivered directly to the email address you use at checkout on February 15, 2027."],
  ["What format is the book?", "You receive a high-resolution digital PDF eBook readable on any phone, tablet, laptop, or desktop."],
  ["Do I need a PayPal account to pre-order?", "No. At checkout, you can pay with any major debit or credit card as a guest without creating or logging into a PayPal account."],
  ["Why pre-order now?", "Pre-ordering locks in early-access pricing before the official February 15, 2027 release and guarantees automatic email delivery the moment it drops."],
];

// From the book's own back cover.
export const AUTHOR_NOTE =
  "I didn't write this from a corner office — I wrote it while testing ideas in the real world, obsessing over why people actually buy, and building from scratch.";
