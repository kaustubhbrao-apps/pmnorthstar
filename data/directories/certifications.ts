import type { Directory, DirEntry } from "./types";

// Exam and certification fees read on each issuing body's own page on
// 30 Dec 2026. USD converted at the RBI reference rate of ₹93.64.

const C = "2026-12-30";
const RATE = 93.64;
const inr = (usd: number) => "₹" + Math.round(usd * RATE).toLocaleString("en-IN");
const n = (usd: number) => Math.round(usd * RATE);

type X = {
  slug: string; name: string; org: string; summary: string; track: string; cost: string; costInr: string; exam: string; renewal: string;
  prereq: string; course: string; sortValue?: number; band?: string; life: boolean; sections: { heading: string; text: string }[]; url: string; label?: string;
};

const cert = (x: X): DirEntry => ({
  slug: x.slug,
  name: x.name,
  org: x.org,
  summary: x.summary,
  facts: [
    { label: "Cost", value: x.cost },
    { label: "In rupees", value: x.costInr },
    { label: "Exam", value: x.exam },
    { label: "Course needed?", value: x.course },
    { label: "Prerequisites", value: x.prereq },
    { label: "Validity", value: x.renewal },
  ],
  facets: { track: x.track, cost: x.band ?? "not-published", validity: x.life ? "lifetime" : "renewal-needed" },
  sortValue: x.sortValue,
  sections: x.sections,
  sourceUrl: x.url,
  sourceLabel: x.label ?? `${x.org} certification page`,
  checkedOn: C,
});

const entries: DirEntry[] = [
  cert({
    slug: "scrum-org-pspo-i", name: "Professional Scrum Product Owner I (PSPO I)", org: "Scrum.org",
    summary: `The cheapest lifetime product owner certification: an online exam at $200 a try (about ${inr(200)}), no course required, no renewal.`,
    track: "product-owner", cost: "$200 per attempt, plus any tax", costInr: `About ${inr(200)} per attempt`,
    exam: "80 questions in 60 minutes, online; 85% to pass", course: "No; a course is recommended, not required",
    prereq: "None", renewal: "Lifetime, no renewal fee", sortValue: n(200), band: "10k-50k", life: true,
    sections: [
      { heading: "Why PMs pick it", text: "You can study from the Scrum Guide and free practice tests, pay only for the exam, and keep the credential for life. The 85% pass mark is strict, so take the free open assessments first." },
      { heading: "PSPO I or CSPO?", text: "PSPO I proves you passed a hard exam; CSPO proves you attended a two-day class. Recruiters in India treat them as roughly equal. PSPO I is cheaper if you are disciplined about self-study." },
    ],
    url: "https://www.scrum.org/assessments/professional-scrum-product-owner-i-certification",
  }),
  cert({
    slug: "scrum-org-pspo-ii", name: "Professional Scrum Product Owner II (PSPO II)", org: "Scrum.org",
    summary: `The advanced product owner exam: 40 questions, 85% to pass, $250 a try (about ${inr(250)}), lifetime validity.`,
    track: "product-owner", cost: "$250 per attempt, plus any tax", costInr: `About ${inr(250)} per attempt`,
    exam: "40 questions in 60 minutes; 85% to pass", course: "No; the Advanced class is highly recommended",
    prereq: "None required; PSPO I and product owner experience recommended", renewal: "Lifetime, no renewal fee", sortValue: n(250), band: "10k-50k", life: true,
    sections: [
      { heading: "Who it suits", text: "Someone already working as a product owner who wants a credential that separates them from the many PSPO I holders. Without real backlog and stakeholder experience, the scenario questions are hard to pass." },
    ],
    url: "https://www.scrum.org/assessments/professional-scrum-product-owner-ii-certification",
  }),
  cert({
    slug: "scrum-alliance-cspo", name: "Certified Scrum Product Owner (CSPO)", org: "Scrum Alliance",
    summary: "Earned by attending a CSPO course with a certified trainer; there is no exam. The price is set by each trainer, and the certification renews every two years.",
    track: "product-owner", cost: "Course fee set by each trainer; renewal fee every 2 years (amount not shown)", costInr: "Varies by trainer; compare several Indian trainers",
    exam: "No exam; complete the course", course: "Yes, a CSPO course with a Scrum Alliance trainer",
    prereq: "None stated", renewal: "Renew every 2 years with a fee and Scrum Education Units (SEUs)", life: false,
    sections: [
      { heading: "What you are paying for", text: "The trainer's two days, not an exam. Quality varies, so pick a trainer with product experience and ask whether the price includes the first two years of membership." },
    ],
    url: "https://www.scrumalliance.org/get-certified/product-owner-track/certified-scrum-product-owner",
  }),
  cert({
    slug: "safe-popm", name: "SAFe Product Owner/Product Manager (POPM)", org: "Scaled Agile",
    summary: "The product certification for companies that run the Scaled Agile Framework, common in Indian IT services and large enterprises. 90-minute exam, 82% to pass, 12 CEUs a year to keep it.",
    track: "product-owner", cost: "Course and exam fees not shown on the page", costInr: "Set by the training provider",
    exam: "90 minutes; 82% to pass", course: "Yes, the POPM course",
    prereq: "None listed", renewal: "Earn 12 continuing education units every year", life: false,
    sections: [
      { heading: "Who it suits", text: "PMs and product owners at large Indian IT and services companies that use SAFe. Outside those companies it carries little weight; PSPO I or CSPO are more widely recognised in startups." },
    ],
    url: "https://scaledagile.com/training/safe-product-owner-product-manager/",
  }),
  cert({
    slug: "aipmm-certified-product-manager", name: "Certified Product Manager (CPM)", org: "AIPMM",
    summary: `The Association of International Product Marketing and Management's credential. The exam-only voucher is $395 for two attempts, plus a $125 to $225 membership, about ${inr(520)} or more in total.`,
    track: "product-management", cost: "$395 exam voucher (2 attempts) plus $125 to $225 AIPMM membership", costInr: `About ${inr(520)} to ${inr(620)} in total`,
    exam: "Online exam; voucher covers two attempts", course: "No; official courses include the exam",
    prereq: "AIPMM membership", renewal: "Not stated on the cost page", sortValue: n(520), band: "10k-50k", life: false,
    sections: [
      { heading: "Who it suits", text: "PMs who want a vendor-neutral product management credential rather than a Scrum role. Some Indian programmes, such as IPL's PGPM, bundle AIPMM certification." },
    ],
    url: "https://aipmm.freshdesk.com/support/solutions/articles/11000120707-how-much-does-certification-cost-",
    label: "AIPMM support page on certification cost",
  }),
  cert({
    slug: "aws-certified-ai-practitioner", name: "AWS Certified AI Practitioner", org: "Amazon Web Services",
    summary: `A foundational AI and generative AI exam for non-engineers: 65 questions in 90 minutes for $100, about ${inr(100)}, valid for 3 years.`,
    track: "ai", cost: "$100, plus any exchange costs", costInr: `About ${inr(100)}`,
    exam: "65 questions in 90 minutes; test centre or online proctored", course: "No; free AWS courses recommended",
    prereq: "None", renewal: "3 years", sortValue: n(100), band: "under-10k", life: false,
    sections: [
      { heading: "Why PMs take it", text: "It teaches the vocabulary of AI products (models, prompting, evaluation, responsible AI) on the cloud most Indian startups use, at a low price. It is a literacy credential, not proof that you can build AI products." },
    ],
    url: "https://aws.amazon.com/certification/certified-ai-practitioner/",
  }),
  cert({
    slug: "google-cloud-generative-ai-leader", name: "Generative AI Leader", org: "Google Cloud",
    summary: `Google Cloud's non-technical generative AI certification: 50 to 60 questions, $99 (about ${inr(99)}), no prerequisites, valid for 3 years.`,
    track: "ai", cost: "$99, plus tax where applicable", costInr: `About ${inr(99)}`,
    exam: "50 to 60 multiple-choice questions in 90 minutes; online or test centre", course: "No",
    prereq: "None", renewal: "3 years", sortValue: n(99), band: "under-10k", life: false,
    sections: [
      { heading: "Who it suits", text: "Product and business people who need to talk about generative AI strategy with engineers and buyers. It is aimed at leaders, so expect business-case questions more than technical ones." },
    ],
    url: "https://cloud.google.com/learn/certification/generative-ai-leader",
  }),
  cert({
    slug: "microsoft-azure-ai-fundamentals", name: "Azure AI Fundamentals (AI-901)", org: "Microsoft",
    summary: "Microsoft's entry-level AI exam, now coded AI-901. The price depends on the country where you sit it; a passing score is 700.",
    track: "ai", cost: "Priced by country; check the Pearson VUE page for India", costInr: "Shown at booking for India",
    exam: "Passing score 700; online or test centre", course: "No; free Microsoft Learn path",
    prereq: "None formal; basic Python and Azure familiarity expected", renewal: "Not stated on the page", life: false,
    sections: [
      { heading: "Students", text: "Microsoft often runs free or discounted fundamentals exams for students and through events. Check Microsoft Learn's offers before you pay." },
    ],
    url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/",
  }),
  cert({
    slug: "ibm-ai-product-manager-coursera", name: "IBM AI Product Manager Professional Certificate", org: "IBM on Coursera",
    summary: "A 10-course beginner series on Coursera, about 3 months at 10 hours a week, included with a Coursera Plus subscription.",
    track: "ai", cost: "Included with Coursera Plus; individual courses can be audited free", costInr: "Coursera Plus price shown at checkout",
    exam: "Graded assignments across 10 courses", course: "Yes, the 10-course series",
    prereq: "None; beginner level", renewal: "Certificate does not expire", life: true,
    sections: [
      { heading: "Who it suits", text: "Students and early-career people who want a structured, low-cost introduction to AI product work with a recognisable brand on the certificate. Finish it faster than three months and you pay for fewer months of the subscription." },
    ],
    url: "https://www.coursera.org/professional-certificates/ibm-ai-product-manager",
  }),
  cert({
    slug: "product-school-ai-product-management", name: "AI Product Management Certification", org: "Product School",
    summary: `A 3-week live certification for working PMs, 12 live hours in small classes, at $2,999, about ${inr(2999)}.`,
    track: "ai", cost: "$2,999; or Pro membership $3,999 a year", costInr: `About ${inr(2999)}`,
    exam: "Graded final project", course: "Yes, 6 live sessions over 3 weeks",
    prereq: "Ideally a year of PM experience", renewal: "Not stated", sortValue: n(2999), band: "50k-plus", life: true,
    sections: [
      { heading: "Timing from India", text: "Cohorts run on US Pacific time. The Feb 16 cohort (3 to 5 AM Pacific) falls at 4:30 to 6:30 PM in India; most others fall late at night." },
    ],
    url: "https://productschool.com/certifications/ai-product-management",
  }),
];

// IBM is both AI and product management.
const ibm = entries.find((e) => e.slug === "ibm-ai-product-manager-coursera");
if (ibm) ibm.facets.track = ["ai", "product-management"];

export const certifications: Directory = {
  slug: "certifications",
  shortTitle: "PM and AI certifications",
  h1: "Product management and AI certifications: cost in rupees, exam and validity",
  metaTitle: "PSPO, CSPO, SAFe POPM, AWS AI & Google AI Certification Cost in India (2026)",
  metaDescription:
    "Cost in rupees, exam format, prerequisites and renewal for 10 product owner, product management and AI certifications, from the issuing body's own pages.",
  keywords: [
    "pspo certification cost in india",
    "cspo certification cost india",
    "safe popm certification cost",
    "product management certification india",
    "aws ai practitioner exam fee india",
    "google generative ai leader certification",
    "aipmm cpm cost",
    "best certification for product manager",
    "ai certification for product managers",
  ],
  intro: [
    "A certification is the cheapest signal a PM can buy, but the price, the exam and the renewal rules differ a lot. This table puts the product owner credentials (PSPO, CSPO, SAFe POPM), the product management ones (AIPMM CPM) and the AI ones PMs are now asked about side by side, in rupees.",
    "Every fee comes from the issuing body's own page. Where a body leaves the price to trainers or to your country, we say so.",
  ],
  entryNoun: "certification",
  entryNounPlural: "certifications",
  columns: ["In rupees", "Exam", "Course needed?", "Validity"],
  sortLabel: "Cost in rupees",
  sortAscending: true,
  facets: [
    {
      key: "track",
      label: "Track",
      options: [
        { slug: "product-owner", label: "Product owner", title: "Product owner certifications compared: PSPO, CSPO and SAFe POPM", intro: "The Scrum product owner credentials. PSPO I is the cheapest and never expires; CSPO needs a course and renewal every two years; SAFe POPM matters mostly at large enterprises." },
        { slug: "product-management", label: "Product management", title: "Product management certifications" },
        { slug: "ai", label: "AI", title: "AI certifications for product managers, priced in rupees", intro: "Short exams that prove AI literacy. AWS and Google Cloud both charge about ₹9,300 and keep the credential valid for three years." },
      ],
    },
    {
      key: "cost",
      label: "Cost",
      options: [
        { slug: "under-10k", label: "Under ₹10,000", title: "Certifications under ₹10,000" },
        { slug: "10k-50k", label: "₹10,000 to ₹50,000", title: "Certifications from ₹10,000 to ₹50,000" },
        { slug: "50k-plus", label: "Above ₹50,000", title: "Certifications above ₹50,000" },
        { slug: "not-published", label: "Price not published", title: "Certifications with no published price", intro: "These bodies leave the price to trainers, subscriptions or your country. Get two or three quotes before you book." },
      ],
    },
    {
      key: "validity",
      label: "Validity",
      options: [
        { slug: "lifetime", label: "Lifetime", title: "Lifetime product certifications with no renewal" },
        { slug: "renewal-needed", label: "Needs renewal", title: "Certifications that need renewal" },
      ],
    },
  ],
  entries,
  methodology: [
    "Fees, exam formats and renewal rules were read on the issuing body's own page on 30 December 2026. USD fees are converted at the RBI reference rate of ₹93.64 for 29 December 2026; your card adds its own margin, and some exams add tax at checkout.",
    "Where the price depends on a trainer or your country, we say so instead of guessing. Course-based programmes from IIMs and edtech companies are in separate directories.",
  ],
  faqs: [
    { question: "What is the cheapest product owner certification?", answer: `Scrum.org's PSPO I: $200 per attempt (about ${inr(200)}), no course required and valid for life.` },
    { question: "Which certification is best for a product manager in India?", answer: "For startups, PSPO I or CSPO shows you know Scrum product ownership; for AI-heavy roles, AWS AI Practitioner or Google's Generative AI Leader adds AI literacy for under ₹10,000. A strong portfolio still matters more than any certificate." },
    { question: "Do these certifications expire?", answer: "Scrum.org's PSPO I and II never expire. CSPO renews every two years, SAFe POPM needs 12 CEUs a year, and the AWS and Google AI certifications last three years." },
  ],
  updatedAt: C,
  related: ["pm-courses", "executive-programmes"],
  schemaType: "Course",
  disclaimer: "NorthStar is independent and is not paid by any certifying body listed here. Fees change; confirm on the issuing body's page before you book.",
  entryTitle: (e) => `${e.name} Cost in India, Exam and Validity`,
  faqFor: (e) => {
    const f = (l: string) => e.facts.find((x) => x.label === l)?.value;
    return [
      { question: `How much does ${e.name} cost in India?`, answer: `${f("Cost")}. ${f("In rupees")}.` },
      { question: `Does ${e.name} expire?`, answer: f("Validity") ?? "" },
      { question: `Do I need a course for ${e.name}?`, answer: f("Course needed?") ?? "" },
    ];
  },
};
