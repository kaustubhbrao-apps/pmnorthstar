import type { Directory, DirEntry } from "./types";

// Prices read on each vendor's own pricing page on 30 Dec 2026, in rupees,
// before 18% GST. "Cost at 50 employees" is our arithmetic from the page's
// base price and per-extra-employee price, cheapest plan that runs payroll.

const C = "2026-12-30";
const r = (x: number) => "₹" + x.toLocaleString("en-IN");

type H = {
  slug: string; name: string; org: string; summary: string; type: string | string[]; model: string; free: boolean; minimum: string;
  plans: string; at20: string; at50: string; at100: string; compliance: string; billing: string; sortValue?: number;
  sections: { heading: string; text: string }[]; url: string; status?: "open" | "unclear";
};

const hr = (h: H): DirEntry => ({
  slug: h.slug,
  name: h.name,
  org: h.org,
  summary: h.summary,
  facts: [
    { label: "Plans", value: h.plans },
    { label: "20 employees", value: h.at20 },
    { label: "50 employees", value: h.at50 },
    { label: "100 employees", value: h.at100 },
    { label: "Minimum", value: h.minimum },
    { label: "Statutory compliance", value: h.compliance },
    { label: "Billing", value: h.billing },
  ],
  facets: { type: h.type, model: h.model, free: h.free ? "has-free-plan" : "no-free-plan" },
  sortValue: h.sortValue,
  sections: h.sections,
  sourceUrl: h.url,
  sourceLabel: `${h.org} pricing page`,
  checkedOn: C,
});

const entries: DirEntry[] = [
  hr({
    slug: "zoho-payroll", name: "Zoho Payroll", org: "Zoho",
    summary: "The cheapest payroll in this list: free for up to 10 employees, then ₹1,000 a month for 25 on annual billing. EPF, ESI, state PT and LWF are in every plan.",
    type: "payroll", model: "base-plus-extra", free: true, minimum: "None",
    plans: "Free (10 employees) · Standard ₹1,000 · Professional ₹3,000 · Premium ₹4,000 a month (annual billing)",
    at20: `${r(1000)} a month (Standard, annual)`, at50: `${r(2000)} a month (Standard: ₹1,000 for 25 + 25 × ₹40)`, at100: `${r(4000)} a month (Standard: ₹1,000 + 75 × ₹40)`,
    compliance: "Income tax, EPF, ESI, state-wise PT and LWF in every plan, including Free; Form 16 with digital signature from Standard",
    billing: "Monthly or annual; monthly costs more (Standard ₹1,250 for 25, ₹50 per extra)",
    sortValue: 2000,
    sections: [
      { heading: "Who it suits", text: "A startup under 10 people can run compliant payroll for nothing. Past that, it stays the cheapest option at every size we priced. The trade-off is scope: Zoho Payroll is payroll, so attendance, leave and reviews need Zoho People or another tool." },
      { heading: "Monthly or annual", text: "Annual billing is 20% cheaper on the base and per extra employee. At 50 employees Standard is ₹2,000 a month annual against ₹2,500 monthly." },
    ],
    url: "https://www.zoho.com/payroll/pricing.html",
  }),
  hr({
    slug: "pocket-hrms", name: "Pocket HRMS", org: "Pocket HRMS",
    summary: "HRMS with payroll from ₹2,995 a month for 50 employees on annual billing, with PF, ESIC, PT and TDS automation.",
    type: ["hrms", "payroll"], model: "base-plus-extra", free: false, minimum: "50 employees",
    plans: "Standard ₹2,995 · Professional ₹4,495 a month for 50 (annual) · Premium on request",
    at20: `${r(2995)} a month (billed as 50)`, at50: `${r(2995)} a month`, at100: `${r(5995)} a month (₹2,995 + 50 × ₹60)`,
    compliance: "Automated PF, ESIC, PT and TDS",
    billing: "Annual; one-time implementation fee (amount varies)",
    sortValue: 2995,
    sections: [
      { heading: "Who it suits", text: "A 30 to 100-person company that wants attendance, leave and payroll in one tool at the lowest full-HRMS price here. Budget for the implementation fee, which the page says depends on size and data migration." },
    ],
    url: "https://www.pocketHRMS.com/pricing/",
  }),
  hr({
    slug: "greythr", name: "greytHR", org: "Greytip Software",
    summary: "India's best-known payroll and HR suite for SMBs. Essential is ₹3,495 a month for up to 50 employees, then ₹45 each.",
    type: ["hrms", "payroll"], model: "base-plus-extra", free: false, minimum: "Priced for 50",
    plans: "Essential ₹3,495 · Growth ₹5,495 a month for 50 · Premium on request",
    at20: `${r(3495)} a month`, at50: `${r(3495)} a month`, at100: `${r(5745)} a month (₹3,495 + 50 × ₹45)`,
    compliance: "Payroll processing included; the pricing page does not list statutory items, so confirm PF, ESI, PT and LWF with sales",
    billing: "Pay per use, no lock-in; annual option billed for 12 months; 7-day free trial",
    sortValue: 3495,
    sections: [
      { heading: "Essential or Growth", text: "Essential covers payroll, leave and basic HR. Growth adds attendance, shifts, overtime and geo-fencing for ₹2,000 more a month at 50 people, and ₹85 instead of ₹45 per extra employee. If you track attendance in another tool, Essential is enough." },
    ],
    url: "https://www.greythr.com/pricing/",
  }),
  hr({
    slug: "razorpayx-payroll", name: "RazorpayX Payroll", org: "Razorpay",
    summary: "Payroll that also pays salaries and files TDS, PF, PT and ESIC with the government. Prime is ₹3,499 a month for up to 20 employees.",
    type: "payroll", model: "base-plus-extra", free: false, minimum: "None",
    plans: "Prime ₹3,499 (up to 20) · Elite ₹6,499 (50, up to 100) · Enterprise custom",
    at20: `${r(3499)} a month (Prime)`, at50: `${r(6499)} a month (Elite)`, at100: `${r(13999)} a month (Elite: ₹6,499 + 50 × ₹150)`,
    compliance: "TDS, PF, PT and ESIC calculated, paid to government portals and filed, at no extra cost",
    billing: "Billed annually from your RazorpayX Payroll balance; 18% GST extra",
    sortValue: 6499,
    sections: [
      { heading: "What you pay more for", text: "It is the priciest option at 50 and 100 people, but it is the only one here whose pricing page says it pays the challans and files the returns, not just calculates them. If no one on your team wants to touch the PF and TDS portals, that is what the premium buys." },
    ],
    url: "https://razorpay.com/payroll/pricing/",
  }),
  hr({
    slug: "zimyo", name: "Zimyo", org: "Zimyo",
    summary: "Per-user HRMS from ₹80 a user a month, billed for at least 50 users, with payroll, attendance and an employee app in the base plan.",
    type: ["hrms", "payroll"], model: "per-employee", free: false, minimum: "50 users",
    plans: "Basic ₹80 · Standard ₹160 · Enterprise ₹240 per user a month",
    at20: `${r(4000)} a month (billed as 50)`, at50: `${r(4000)} a month`, at100: `${r(8000)} a month`,
    compliance: "Payroll compliance listed in Basic; details on a separate page",
    billing: "Monthly or yearly; half-yearly and yearly discounts on request; 14-day trial; no cancellation fee",
    sortValue: 4000,
    sections: [
      { heading: "Add-ons add up", text: "HR analytics is ₹20,000 a licence a month and the applicant tracker ₹4,000 a recruiter a month. Timesheets, the learning module and trip management are ₹40 a user a month each." },
    ],
    url: "https://www.zimyo.com/pricing",
  }),
  hr({
    slug: "hrone", name: "HROne", org: "HROne",
    summary: "HRMS with payroll from ₹4,950 a month for 50 users, then ₹99 each, with no contractual lock-in.",
    type: ["hrms", "payroll"], model: "base-plus-extra", free: false, minimum: "50 users",
    plans: "Basic ₹4,950 · Professional ₹6,500 a month for 50 · Enterprise custom",
    at20: `${r(4950)} a month (billed as 50)`, at50: `${r(4950)} a month`, at100: `${r(9900)} a month (₹4,950 + 50 × ₹99)`,
    compliance: "Statutory compliance plus returns and challans in payroll",
    billing: "Card billing only; starts at go-live; 2 months' notice to stop",
    sortValue: 4950,
    sections: [
      { heading: "Read the exit terms", text: "No lock-in, but the FAQ asks for two months' notice to stop, so leaving costs up to two months' fees." },
    ],
    url: "https://hrone.cloud/pricing/",
  }),
  hr({
    slug: "factohr", name: "factoHR", org: "factoHR",
    summary: "Free HR records for up to 20 employees; payroll starts with Core at ₹4,999 a month for 50.",
    type: ["hrms", "payroll"], model: "base-plus-extra", free: true, minimum: "Priced for 50",
    plans: "Free (20, no payroll) · Core ₹4,999 · Premium ₹5,999 · Ultimate ₹6,999 a month for 50",
    at20: `${r(4999)} a month for payroll (Free covers records and payslips only)`, at50: `${r(4999)} a month`, at100: `${r(9949)} a month (₹4,999 + 50 × ₹99)`,
    compliance: "Statutory compliance in Core and above, not in Free",
    billing: "Quarterly or yearly, plus staff training charges; no lock-in",
    sortValue: 4999,
    sections: [
      { heading: "The free plan", text: "Free holds employee data, letters and payslip generation for up to 20 people. It does not run payroll calculations or compliance, so it is a record-keeping tool, not a payroll tool." },
    ],
    url: "https://www.factohr.com/pricing/",
  }),
  hr({
    slug: "sumhr", name: "sumHR", org: "sumHR",
    summary: "Simple per-employee pricing: ₹1,428 a year per employee, about ₹119 a month, with payroll, attendance and performance.",
    type: ["hrms", "payroll"], model: "per-employee", free: false, minimum: "Not stated",
    plans: "One subscription at ₹1,428 per employee a year",
    at20: `About ${r(2380)} a month`, at50: `About ${r(5950)} a month`, at100: `About ${r(11900)} a month`,
    compliance: "Payroll with IT declarations and expense claims; statutory details not listed on the page",
    billing: "Annual per employee; pay as you go",
    sortValue: 5950,
    sections: [
      { heading: "Who it suits", text: "Small teams under about 25 people, where per-employee pricing beats the 50-seat minimums elsewhere. Above 40 people the flat-base plans get cheaper." },
    ],
    url: "https://www.sumhr.com/pricing/",
  }),
  hr({
    slug: "keka", name: "Keka", org: "Keka",
    summary: "A full HRMS and payroll suite popular with Indian startups. Prices are not published; you get a quote after a demo, plus a setup fee.",
    type: ["hrms", "payroll"], model: "quote", free: false, minimum: "Not published",
    plans: "Foundation · Strength · Growth (HRMS and payroll); Hiring and PSA sold separately",
    at20: "Quoted", at50: "Quoted", at100: "Quoted",
    compliance: "PF, ESI, LWF and TDS reports in Foundation",
    billing: "Quote after demo; nominal setup fee",
    sections: [
      { heading: "What each plan adds", text: "Foundation covers core HR, leave, attendance, payroll and compliance. Strength adds e-sign onboarding, geo-fencing and analytics. Growth adds OKRs, 360 reviews, workflow automation and integrations. Get quotes from two or three vendors above to anchor the negotiation." },
    ],
    url: "https://www.keka.com/pricing",
  }),
  hr({
    slug: "zoho-people", name: "Zoho People", org: "Zoho",
    summary: "Zoho's HR suite for attendance, performance and learning, free for 5 users. Paid prices are not shown on the page; Zoho Payroll is bundled in Enterprise.",
    type: "hrms", model: "quote", free: true, minimum: "5 users on all plans",
    plans: "Free (5 users) · Essential HR · Professional · Premium · Enterprise (includes Zoho Payroll)",
    at20: "Not shown", at50: "Not shown", at100: "Not shown",
    compliance: "Via Zoho Payroll (India) in Enterprise",
    billing: "Quote above 500 users",
    sections: [
      { heading: "Pair it or skip it", text: "If you only need payroll, Zoho Payroll alone is cheaper. Zoho People earns its place when you also need attendance, appraisals and a help desk for staff queries." },
    ],
    url: "https://www.zoho.com/people/pricing.html",
  }),
  hr({
    slug: "qandle", name: "Qandle", org: "Qandle",
    summary: "HRMS with five tiers priced up to 50 employees, billed for at least 50 users. Rates are not shown on the page.",
    type: ["hrms", "payroll"], model: "quote", free: false, minimum: "Billed for 50 users",
    plans: "Foundation · Regular · Plus · Premium · Enterprise (1,000+)",
    at20: "Not shown (billed as 50)", at50: "Not shown", at100: "Not shown",
    compliance: "Compliance experts for PF, ESI and TDS (per FAQ)",
    billing: "Monthly or yearly; one-time implementation fee",
    sections: [
      { heading: "Before a demo", text: "The pricing page loads without numbers. Ask for the per-employee rate for your plan in writing, plus the implementation fee." },
    ],
    url: "https://www.qandle.com/pricing.html",
  }),
];

export const hrSoftware: Directory = {
  slug: "hr-payroll-software",
  shortTitle: "HR and payroll software",
  h1: "HR and payroll software for Indian startups: real prices at 20, 50 and 100 employees",
  metaTitle: "Payroll Software Pricing India 2026: greytHR, Zoho, RazorpayX, Keka Compared",
  metaDescription:
    "What 11 Indian HR and payroll tools cost a month at 20, 50 and 100 employees, with PF, ESI, PT and TDS coverage, seat minimums and lock-ins, from each vendor's own pricing page.",
  keywords: [
    "payroll software india pricing",
    "greythr pricing",
    "razorpay payroll pricing",
    "zoho payroll pricing india",
    "keka pricing",
    "hrms software india price",
    "best payroll software for startups india",
    "hr software for small business india",
    "pf esi payroll software",
    "zimyo pricing",
  ],
  intro: [
    "Indian HR software prices are usually a base fee for the first 50 employees plus a per-head charge after that, with seat minimums that punish small teams. We did the arithmetic: what each tool costs a month at 20, 50 and 100 employees, on its cheapest plan that actually runs payroll.",
    "Every row also says what the pricing page promises on statutory compliance (PF, ESI, professional tax, LWF and TDS), because that is the part that costs penalties when it goes wrong.",
  ],
  entryNoun: "tool",
  entryNounPlural: "tools",
  columns: ["20 employees", "50 employees", "100 employees", "Minimum"],
  sortLabel: "Monthly cost at 50 employees",
  sortAscending: true,
  facets: [
    {
      key: "type",
      label: "Type",
      options: [
        { slug: "payroll", label: "Payroll", title: "Payroll software in India: monthly cost compared" },
        { slug: "hrms", label: "Full HRMS", title: "HRMS software in India with payroll: prices compared", intro: "Suites that bundle attendance, leave, onboarding and payroll. Most are priced for a minimum of 50 employees, so a 20-person team pays the 50-person price." },
      ],
    },
    {
      key: "model",
      label: "Pricing model",
      options: [
        { slug: "base-plus-extra", label: "Base fee plus per head", title: "HR software priced as a base fee plus a per-employee charge" },
        { slug: "per-employee", label: "Per employee", title: "Per-employee HR software pricing in India" },
        { slug: "quote", label: "Quote only", title: "HR software with no published price", intro: "These vendors do not publish rates. Use the published prices in the rest of this directory as your anchor when you negotiate." },
      ],
    },
    {
      key: "free",
      label: "Free plan",
      options: [
        { slug: "has-free-plan", label: "Has a free plan", title: "Free HR and payroll software in India", intro: "Zoho Payroll runs full compliant payroll free for up to 10 employees. factoHR and Zoho People offer free record-keeping plans without payroll." },
        { slug: "no-free-plan", label: "No free plan", title: "Paid-only HR and payroll software" },
      ],
    },
  ],
  entries,
  methodology: [
    "Prices were read on each vendor's own pricing page on 30 December 2026, in rupees and before 18% GST. Monthly costs at 20, 50 and 100 employees are our arithmetic from the base fee and the per-extra-employee rate on the cheapest plan that runs payroll; where a vendor bills a minimum of 50, a 20-person company pays the 50-person price.",
    "Compliance coverage is what the pricing page says. Several pages do not spell it out; we say so on those rows. Implementation and setup fees are noted where the page mentions them, usually without an amount.",
  ],
  faqs: [
    { question: "What is the cheapest payroll software in India?", answer: "Zoho Payroll: free for up to 10 employees, ₹1,000 a month for 25 on annual billing, and about ₹2,000 a month at 50 employees, before GST." },
    { question: "Which payroll software files PF and TDS for me?", answer: "RazorpayX Payroll's pricing page says it calculates, pays and files TDS, PF, PT and ESIC at no extra cost. Most others calculate the amounts and generate the reports; check what 'compliance' means on each plan." },
    { question: "Why does a 20-person company pay for 50?", answer: "Pocket HRMS, Zimyo, HROne, Qandle and greytHR price for 50 employees as the base. Below 50, Zoho Payroll, RazorpayX Prime (up to 20) and sumHR's per-employee pricing cost less." },
    { question: "Is GST extra on HR software?", answer: "Yes. All prices here are before 18% GST, which a GST-registered business can usually claim back as input credit." },
  ],
  updatedAt: C,
  related: ["saas-pricing", "pm-tools"],
  schemaType: "SoftwareApplication",
  disclaimer: "NorthStar is independent and is not paid by any vendor listed here. Prices change; confirm on the vendor's page or quote before you buy.",
  entryTitle: (e) => `${e.name} Pricing: Cost for 20, 50 and 100 Employees`,
  faqFor: (e) => {
    const f = (l: string) => e.facts.find((x) => x.label === l)?.value;
    return [
      { question: `How much does ${e.name} cost for 50 employees?`, answer: `${f("50 employees")}, before 18% GST.` },
      { question: `Does ${e.name} handle PF, ESI and TDS?`, answer: f("Statutory compliance") ?? "" },
      { question: `What are ${e.name}'s plans?`, answer: f("Plans") ?? "" },
    ];
  },
};
