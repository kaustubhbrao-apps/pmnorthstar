import type { Directory, DirEntry } from "./types";

// Prices read on each vendor's own pricing page on 30 Dec 2026. Rupee
// prices exclude 18% GST unless the row says otherwise. USD prices
// converted at the RBI reference rate of ₹93.64 (29 Dec 2026).

const C = "2026-12-30";
const RATE = 93.64;
const inr = (usd: number) => "₹" + Math.round(usd * RATE).toLocaleString("en-IN");

type P = {
  slug: string; name: string; org: string; summary: string; category: string; currency: "inr" | "usd"; free: boolean;
  freeOption: string; entry: string; plans: string; billing: string; sortValue?: number; sections: { heading: string; text: string }[]; url: string;
};

const CAT: Record<string, string> = {
  payments: "Payments",
  accounting: "Accounting and GST billing",
  "email-support": "Email and support",
  "messaging-commerce": "Messaging, shipping and subscriptions",
};

const p = (x: P): DirEntry => ({
  slug: x.slug,
  name: x.name,
  org: x.org,
  summary: x.summary,
  facts: [
    { label: "Category", value: CAT[x.category] },
    { label: "Free option", value: x.freeOption },
    { label: "Entry price", value: x.entry },
    { label: "All plans", value: x.plans },
    { label: "Billing", value: x.billing },
  ],
  facets: { category: x.category, currency: x.currency, free: x.free ? "has-free-plan" : "no-free-plan" },
  sortValue: x.sortValue,
  sections: x.sections,
  sourceUrl: x.url,
  sourceLabel: `${x.org} pricing page`,
  checkedOn: C,
});

const entries: DirEntry[] = [
  p({
    slug: "razorpay-payment-gateway", name: "Payment Gateway", org: "Razorpay",
    summary: "2% per transaction plus GST on the standard plan, with no setup fee and no annual maintenance charge. Custom pricing above ₹5 lakh a month in revenue.",
    category: "payments", currency: "inr", free: false,
    freeOption: "No fee to set up or maintain; you pay per transaction", entry: "2% per transaction + 18% GST on the fee",
    plans: "Standard 2% · Enterprise custom (above ₹5 lakh monthly revenue)", billing: "Deducted from settlements",
    sections: [
      { heading: "What 2% means on ₹1 lakh", text: "₹2,000 in fees plus ₹360 GST, so you receive about ₹97,640. The page does not show a separate UPI rate; ask, because UPI on many gateways is priced differently from cards." },
    ],
    url: "https://razorpay.com/pricing/",
  }),
  p({
    slug: "cashfree-payment-gateway", name: "Payment Gateway", org: "Cashfree Payments",
    summary: "1.95% standard platform fee, 2.99% on international cards, zero setup fee, and a launch offer of 0% on the first ₹20 lakh of domestic sales for new merchants.",
    category: "payments", currency: "inr", free: false,
    freeOption: "New merchants: 0% on the first ₹20 lakh of domestic GMV (offer terms apply)", entry: "1.95% per transaction + GST",
    plans: "Standard 1.95% · Amex 2% · corporate cards 2.25% · international 2.99% · UPI Autopay ₹7.5 + ₹5 or ₹15", billing: "GST at 18% deducted from settlements",
    sections: [
      { heading: "Against Razorpay", text: "On ₹1 lakh of standard payments Cashfree's 1.95% saves ₹50 before GST against Razorpay's 2%. The launch offer matters more for a new business: the first ₹20 lakh of domestic sales carry no platform fee." },
    ],
    url: "https://www.cashfree.com/payment-gateway-charges/",
  }),
  p({
    slug: "payu-payment-gateway", name: "Payment Gateway", org: "PayU India",
    summary: "2% on cards, net banking, wallets and pay-later, 3% on Amex, Diners, EMI and international, with no setup or maintenance fee. UPI pricing depends on your business.",
    category: "payments", currency: "inr", free: false,
    freeOption: "No setup or maintenance fee", entry: "2% per transaction + GST",
    plans: "Standard 2% · Amex, Diners, EMI, international 3% · Enterprise custom", billing: "GST extra",
    sections: [
      { heading: "Watch the 3% methods", text: "If many customers pay by EMI or international card, PayU's 3% on those is a full point above its standard rate. Check your payment mix before you choose a gateway." },
    ],
    url: "https://payu.in/pricing",
  }),
  p({
    slug: "zoho-books", name: "Zoho Books", org: "Zoho",
    summary: "GST-ready accounting with a free plan for 1 user and 1,000 invoices a year; Standard is ₹749 a month on annual billing for 3 users.",
    category: "accounting", currency: "inr", free: true,
    freeOption: "1 user + 1 accountant, 1,000 invoices a year, GST reports and filing", entry: "Standard ₹749 a month (annual) or ₹899 (monthly), 3 users",
    plans: "Free · Standard ₹749 · Professional ₹1,499 · Premium ₹2,999 · Elite ₹4,999 · Ultimate ₹7,999 (annual)", billing: "Monthly or annual; extra users ₹150 a month (annual)",
    sortValue: 749,
    sections: [
      { heading: "Who it suits", text: "A startup that wants cloud accounting with GST returns, e-invoicing and a free tier that holds until about 80 invoices a month. Your CA can log in on the free plan too." },
    ],
    url: "https://www.zoho.com/in/books/pricing/",
  }),
  p({
    slug: "tallyprime", name: "TallyPrime", org: "Tally Solutions",
    summary: "India's default desktop accounting software. Silver (single PC) rents at ₹750 a month or costs ₹22,500 for a lifetime licence, plus GST.",
    category: "accounting", currency: "inr", free: false,
    freeOption: "None (educational mode on download)", entry: "Silver ₹750 a month rental, or ₹22,500 lifetime",
    plans: "Silver ₹750/mo or ₹22,500 lifetime · Gold (multi-user) ₹2,250/mo or ₹67,500 lifetime; 12-month rentals 10% off", billing: "Rentals auto-renew; all prices + 18% GST",
    sortValue: 750,
    sections: [
      { heading: "Rent or buy", text: "Silver's lifetime licence equals 30 months of monthly rent, or about 33 months at the discounted annual rental (₹8,100 a year). If you expect to use Tally for three years or more, buying is cheaper; the page says Gold's lifetime licence includes TSS, Tally's update and connected-services plan." },
      { heading: "Who it suits", text: "Businesses whose CA works in Tally, which is most of them. Cloud tools like Zoho Books suit founders who want to see the books on a phone." },
    ],
    url: "https://tallysolutions.com/buy-tally/",
  }),
  p({
    slug: "mybillbook", name: "myBillBook", org: "FloBiz",
    summary: "GST billing and inventory app for small businesses on phone, web and desktop, from ₹3,490 a year.",
    category: "accounting", currency: "inr", free: false,
    freeOption: "None listed", entry: "Plus ₹3,490 a year (about ₹291 a month)",
    plans: "Plus ₹3,490/yr · Pro ₹3,990/yr · Pro Max from ₹570/mo (annual)", billing: "Yearly; yearly saves up to 20% over monthly",
    sortValue: 291,
    sections: [
      { heading: "Who it suits", text: "Shops and small traders who bill from a phone. Pro Max adds e-way bills and e-invoicing, which you need above the GST turnover thresholds." },
    ],
    url: "https://mybillbook.in/pricing",
  }),
  p({
    slug: "zoho-mail", name: "Zoho Mail", org: "Zoho",
    summary: "Business email on your own domain, free for up to 5 users; paid plans from ₹59 a user a month on annual billing.",
    category: "email-support", currency: "inr", free: true,
    freeOption: "Up to 5 users on one domain, 5 GB each, no IMAP or POP", entry: "Mail Lite ₹59 a user a month (annual, 5 GB)",
    plans: "Mail Lite ₹59 / ₹75 · Workplace Standard ₹99 · Mail Premium ₹199 · Workplace Professional ₹399 (annual)", billing: "Mostly annual; Workplace plans also monthly",
    sortValue: 59,
    sections: [
      { heading: "The free plan catch", text: "No IMAP or POP on the free plan, so you cannot use Gmail's or Outlook's apps to read it; you use Zoho's own apps. For a founding team that is usually fine." },
    ],
    url: "https://www.zoho.com/mail/zohomail-pricing.html",
  }),
  p({
    slug: "freshdesk", name: "Freshdesk", org: "Freshworks",
    summary: `Customer support help desk. Growth is $19 an agent a month on annual billing, about ${inr(19)}; there is no free plan, only a 14-day trial.`,
    category: "email-support", currency: "usd", free: false,
    freeOption: "14-day trial of Enterprise, then the account is suspended without a plan", entry: `Growth $19 per agent a month, annual (about ${inr(19)})`,
    plans: `Growth $19 · Pro $55 · Enterprise $89 per agent a month (annual); about ${inr(19)}, ${inr(55)}, ${inr(89)}`, billing: "Annual saves 20%; priced in US dollars",
    sortValue: Math.round(19 * RATE),
    sections: [
      { heading: "Rupees or dollars", text: "Freshworks was founded in Chennai, but its pricing page shows dollars outside India. Indian buyers may see rupee pricing when signed in from India; compare before you commit." },
    ],
    url: "https://www.freshworks.com/freshdesk/pricing/",
  }),
  p({
    slug: "interakt", name: "Interakt", org: "Interakt",
    summary: "WhatsApp marketing, support and sales CRM. The Sales CRM is ₹2,499 a month for 5 agents; Meta's template message charges are extra.",
    category: "messaging-commerce", currency: "inr", free: false,
    freeOption: "None listed", entry: "Sales CRM ₹2,499 a month for 5 agents",
    plans: "Sales CRM ₹2,499/mo (5 agents, ₹499 per extra) · Marketing and support plans priced in USD from $12/mo", billing: "Monthly or quarterly; WhatsApp template charges above the free limit added",
    sortValue: 2499,
    sections: [
      { heading: "Two bills", text: "You pay Interakt's subscription and, separately, WhatsApp's per-template message charges above the free limit. Budget for both: a broadcast campaign can cost more in message fees than the subscription." },
    ],
    url: "https://www.interakt.shop/pricing/",
  }),
  p({
    slug: "shiprocket", name: "Shiprocket", org: "Shiprocket",
    summary: "Shipping aggregator for D2C sellers: free up to 5 orders a month, then ₹199 to ₹799 a month, with the plan fee refunded if you ship enough.",
    category: "messaging-commerce", currency: "inr", free: true,
    freeOption: "Lite: up to 5 orders a month, average ₹45 a shipment", entry: "Business ₹199 a month (5 to 50 orders, average ₹41 a shipment)",
    plans: "Lite free · Business ₹199 · Advanced ₹499 · Pro ₹799 a month", billing: "Monthly; plan fee refunded at 100, 500 or 1,000 shipments a month",
    sortValue: 199,
    sections: [
      { heading: "The real cost is per shipment", text: "The plan fee is small; the average shipment cost (₹45 on Lite down to ₹36 on Pro) is what adds up. Each paid plan refunds its fee once you ship enough in a month: 100 shipments on Business, 500 on Advanced, 1,000 on Pro." },
    ],
    url: "https://www.shiprocket.in/pricing/",
  }),
  p({
    slug: "chargebee", name: "Chargebee Billing", org: "Chargebee",
    summary: "Subscription billing for SaaS and subscription businesses: $0 plus 0.8% of invoicing volume, or $99 plus 0.65%, breaking even at $66,000 a month.",
    category: "messaging-commerce", currency: "usd", free: true,
    freeOption: "$0 base fee; you pay 0.8% of monthly invoicing volume", entry: `$0 + 0.8% of invoicing, or $99 (about ${inr(99)}) + 0.65%`,
    plans: "Flow $0 + 0.80% or $99 + 0.65% · Enterprise on request", billing: "Monthly; priced in US dollars",
    sortValue: 0,
    sections: [
      { heading: "Which option", text: `Below $66,000 a month in invoices (about ${inr(66000)}), the $0 + 0.8% option is cheaper. On ₹10 lakh a month of invoices that is about ₹8,000 a month.` },
    ],
    url: "https://www.chargebee.com/pricing/",
  }),
];

export const saasPricing: Directory = {
  slug: "saas-pricing",
  shortTitle: "Indian SaaS pricing",
  h1: "What Indian startup software costs: payments, accounting, email, support and shipping",
  metaTitle: "Indian SaaS Pricing 2026: Razorpay vs Cashfree vs PayU, Zoho Books, Tally, Shiprocket",
  metaDescription:
    "Payment gateway fees, accounting and GST billing software, email, support, WhatsApp and shipping tools from Indian companies, with the prices each vendor prints, checked on 30 Dec 2026.",
  keywords: [
    "razorpay vs cashfree charges",
    "payment gateway charges india",
    "zoho books pricing india",
    "tally prime price",
    "shiprocket pricing",
    "zoho mail pricing india",
    "mybillbook price",
    "payu charges",
    "freshdesk pricing india",
    "chargebee pricing",
  ],
  intro: [
    "The tools an Indian startup actually pays for in year one, from Indian companies: a payment gateway, accounting with GST, business email, a help desk, WhatsApp and shipping. Each row shows the price the vendor prints, the free option if there is one, and the catch.",
    "Prices are before 18% GST unless we say otherwise. For product team tools like Jira and Figma, and for HR and payroll, see the related directories.",
  ],
  entryNoun: "tool",
  entryNounPlural: "tools",
  columns: ["Category", "Free option", "Entry price", "Billing"],
  sortLabel: "Entry paid price a month",
  sortAscending: true,
  facets: [
    {
      key: "category",
      label: "Category",
      options: [
        { slug: "payments", label: "Payments", title: "Payment gateway charges in India: Razorpay vs Cashfree vs PayU", intro: "All three charge no setup fee and no annual maintenance on their standard plans. Cashfree's 1.95% is the lowest standard rate; PayU charges 3% on EMI and international cards; Razorpay is 2% across the board, with custom pricing above ₹5 lakh a month." },
        { slug: "accounting", label: "Accounting and GST", title: "Accounting and GST billing software prices in India", intro: "Zoho Books has the only free plan; myBillBook is the cheapest paid app at about ₹291 a month; TallyPrime is what most CAs use, from ₹750 a month or ₹22,500 for life." },
        { slug: "email-support", label: "Email and support", title: "Business email and help desk pricing for Indian startups" },
        { slug: "messaging-commerce", label: "Messaging, shipping, subscriptions", title: "WhatsApp, shipping and subscription billing tools: prices" },
      ],
    },
    {
      key: "currency",
      label: "Priced in",
      options: [
        { slug: "inr", label: "Rupees", title: "Indian software priced in rupees" },
        { slug: "usd", label: "US dollars", title: "Indian-founded software priced in dollars" },
      ],
    },
    {
      key: "free",
      label: "Free option",
      options: [
        { slug: "has-free-plan", label: "Has a free option", title: "Free plans from Indian SaaS companies" },
        { slug: "no-free-plan", label: "Paid only", title: "Paid-only Indian startup tools" },
      ],
    },
  ],
  entries,
  methodology: [
    "Prices were read on each vendor's own pricing page on 30 December 2026. Rupee prices exclude 18% GST unless stated. US dollar prices are converted at the RBI reference rate of ₹93.64.",
    "Payment gateways are priced per transaction, so they are not ranked by monthly price. Offers and launch discounts are marked as such.",
  ],
  faqs: [
    { question: "Which payment gateway is cheapest in India?", answer: "On standard rates, Cashfree at 1.95% per transaction, against 2% at Razorpay and PayU. New Cashfree merchants also get 0% on the first ₹20 lakh of domestic sales under its current offer. All add 18% GST on the fee." },
    { question: "Is there free GST accounting software?", answer: "Zoho Books has a free plan for 1 user plus an accountant, up to 1,000 invoices a year, with GST reports and filing." },
    { question: "Should I rent or buy Tally?", answer: "TallyPrime Silver costs ₹750 a month to rent or ₹22,500 for a lifetime licence (plus GST). The lifetime licence pays for itself in about 30 months." },
  ],
  updatedAt: C,
  related: ["pm-tools", "hr-payroll-software"],
  schemaType: "SoftwareApplication",
  disclaimer: "NorthStar is independent and is not paid by any vendor listed here. Prices and offers change; confirm on the vendor's page before you sign up.",
  entryTitle: (e) => (e.name.includes(e.org) || e.org.includes(e.name) ? `${e.name} Pricing in India` : `${e.org} ${e.name} Pricing in India`),
  faqFor: (e) => {
    const f = (l: string) => e.facts.find((x) => x.label === l)?.value;
    return [
      { question: `How much does ${e.org} ${e.name} cost?`, answer: `${f("Entry price")}. ${f("All plans")}.` },
      { question: `Does ${e.org} ${e.name} have a free plan?`, answer: f("Free option") ?? "" },
    ];
  },
};
