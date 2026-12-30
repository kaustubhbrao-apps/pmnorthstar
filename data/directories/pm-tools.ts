import type { Directory, DirEntry } from "./types";

// Prices read on each vendor's own pricing page on 30 Dec 2026. Vendors
// show these pages in US dollars outside India; rupee figures use the RBI
// reference rate of ₹93.64 per US dollar (29 Dec 2026) and are before GST.

const C = "2026-12-30";
const RATE = 93.64;
const inr = (usd: number) => "₹" + Math.round(usd * RATE).toLocaleString("en-IN");
const n = (usd: number) => Math.round(usd * RATE);

const GST_NOTE =
  "Add 18% GST. Indian businesses pay it on imported software under the reverse charge (and can usually claim it back as input credit); individuals see it added at checkout.";

type T = {
  slug: string; name: string; org: string; summary: string; category: string | string[]; model: string; free: boolean;
  freePlan: string; paidFrom: string; rupees: string; billing: string; plans: string; sortValue?: number;
  sections: { heading: string; text: string }[]; url: string;
};

const tool = (t: T): DirEntry => ({
  slug: t.slug,
  name: t.name,
  org: t.org,
  summary: t.summary,
  facts: [
    { label: "Category", value: Array.isArray(t.category) ? t.category.map(cat).join(", ") : cat(t.category) },
    { label: "Free plan", value: t.freePlan },
    { label: "Paid from", value: t.paidFrom },
    { label: "In rupees", value: t.rupees },
    { label: "Billing", value: t.billing },
    { label: "All plans", value: t.plans },
  ],
  facets: { category: t.category, model: t.model, free: t.free ? "has-free-plan" : "no-free-plan" },
  sortValue: t.sortValue,
  sections: [...t.sections, { heading: "Tax", text: GST_NOTE }],
  sourceUrl: t.url,
  sourceLabel: `${t.org} pricing page`,
  checkedOn: C,
});

const CATS: Record<string, string> = {
  "project-tracking": "Project and issue tracking",
  "docs-wiki": "Docs and wikis",
  "design-whiteboard": "Design and whiteboards",
  "product-analytics": "Product analytics",
  roadmapping: "Roadmapping",
  "user-research": "User research and feedback",
  "async-video": "Async video",
};
const cat = (s: string) => CATS[s] ?? s;

const entries: DirEntry[] = [
  tool({
    slug: "jira", name: "Jira", org: "Atlassian",
    summary: "The default issue tracker in Indian product companies. Free for up to 10 users; Standard is $8.48 a user a month, about " + inr(8.48) + ".",
    category: "project-tracking", model: "per-seat", free: true,
    freePlan: "Up to 10 users, 2 GB storage, 150 automation steps a month",
    paidFrom: "Standard $8.48 per user a month", rupees: `About ${inr(8.48)} per user a month (Premium about ${inr(15.56)})`,
    billing: "Monthly or annual (annual saves up to 17%); Enterprise annual only",
    plans: "Free $0 · Standard $8.48 · Premium $15.56 · Enterprise on request",
    sortValue: n(8.48),
    sections: [
      { heading: "What a 10-person team pays", text: `Nothing, on the Free plan, as long as you stay at 10 users. Hire the 11th person and every seat moves to Standard: 11 × $8.48 is about ${inr(8.48 * 11)} a month before GST. That step from zero to everyone-paying is the single biggest cost jump in this list.` },
      { heading: "Who it suits", text: "Teams that already live in Atlassian (Confluence, Bitbucket) or work with engineering teams who expect Jira. If your team is under ten and mostly product and design, Linear or Trello cost less effort to set up." },
    ],
    url: "https://www.atlassian.com/software/jira/pricing",
  }),
  tool({
    slug: "linear", name: "Linear", org: "Linear",
    summary: `A fast issue tracker popular with startups. Free for 250 issues and 2 teams; Basic is $10 a user a month on annual billing, about ${inr(10)}.`,
    category: "project-tracking", model: "per-seat", free: true,
    freePlan: "250 issues, 2 teams",
    paidFrom: "Basic $10 per user a month, billed yearly", rupees: `About ${inr(10)} per user a month (Business about ${inr(16)})`,
    billing: "Yearly prices shown; Enterprise annual only",
    plans: "Free $0 · Basic $10 · Business $16 · Enterprise custom",
    sortValue: n(10),
    sections: [
      { heading: "Where the free plan runs out", text: "The 250-issue cap, not users. An active team of five files 250 issues in a month or two, so treat Free as a trial. Basic lifts issues to unlimited and allows 5 teams; Business removes the team cap." },
      { heading: "Who it suits", text: "Small product and engineering teams that want speed and keyboard shortcuts more than heavy configuration. Larger orgs with complex workflows often stay on Jira." },
    ],
    url: "https://linear.app/pricing",
  }),
  tool({
    slug: "asana", name: "Asana", org: "Asana",
    summary: `Work management for cross-functional teams. Free for 2 users; Starter is $10.99 a user a month on annual billing, about ${inr(10.99)}.`,
    category: "project-tracking", model: "per-seat", free: true,
    freePlan: "Personal plan, up to 2 users",
    paidFrom: "Starter $10.99 per user a month (annual) or $13.49 (monthly)", rupees: `About ${inr(10.99)} per user a month on annual billing`,
    billing: "Monthly or annual (annual saves up to 18%)",
    plans: "Personal $0 · Starter $10.99 · Advanced $24.99 · Enterprise custom (annual prices)",
    sortValue: n(10.99),
    sections: [
      { heading: "Who it suits", text: "Product teams that coordinate with marketing, ops and design more than with engineering. The free plan's two-user limit makes it a solo tool; a real team starts paying on day one." },
    ],
    url: "https://asana.com/pricing",
  }),
  tool({
    slug: "monday-work-management", name: "monday work management", org: "monday.com",
    summary: `Boards and workflows with a 3-seat minimum. Basic is $9 a seat a month on annual billing, about ${inr(9)}.`,
    category: "project-tracking", model: "per-seat", free: true,
    freePlan: "Up to 2 seats, 3 boards, 3 docs",
    paidFrom: "Basic $9 per seat a month, annual billing, 3 seats minimum", rupees: `About ${inr(9)} per seat a month, so at least ${inr(27)} a month`,
    billing: "Prices shown for annual billing; monthly billing is not discounted",
    plans: "Free · Basic $9 · Standard $12 · Pro $19 · Enterprise custom",
    sortValue: n(9),
    sections: [
      { heading: "The seat minimum", text: "Paid plans start at 3 seats, so even a solo founder pays for three. Standard is the first plan with automations (250 actions a month) and guest access." },
    ],
    url: "https://monday.com/pricing",
  }),
  tool({
    slug: "clickup", name: "ClickUp", org: "ClickUp",
    summary: `An everything-app for tasks, docs and goals. Core is $9 a user a month on annual billing (regularly $12), about ${inr(9)}.`,
    category: ["project-tracking", "docs-wiki"], model: "per-seat", free: true,
    freePlan: "Free Forever: 60 MB storage, 5 Spaces, 100 automation actions a month",
    paidFrom: "Core $9 per user a month, billed yearly (regular price $12)", rupees: `About ${inr(9)} per user a month at the offer price`,
    billing: "Yearly prices shown; AI add-on $10 per 10,000 credits",
    plans: "Free · Core $9 · Business $17 · Max $100 · Enterprise custom (yearly, offer prices)",
    sortValue: n(9),
    sections: [
      { heading: "Read the struck-out price", text: `The page shows Core at $9 and Business at $17 against regular prices of $12 and $25. Budget for the regular price at renewal: about ${inr(12)} and ${inr(25)} per user a month.` },
    ],
    url: "https://clickup.com/pricing",
  }),
  tool({
    slug: "trello", name: "Trello", org: "Atlassian",
    summary: `The cheapest paid plan in this list: Standard is $5 a user a month on annual billing, about ${inr(5)}. Free covers 10 boards and 10 collaborators.`,
    category: "project-tracking", model: "per-seat", free: true,
    freePlan: "Up to 10 boards per Workspace, 10 collaborators",
    paidFrom: "Standard $5 per user a month (annual) or $6 (monthly)", rupees: `About ${inr(5)} per user a month on annual billing`,
    billing: "Monthly or annual; Enterprise annual only ($210 a user a year)",
    plans: "Free $0 · Standard $5 · Premium $10 · Enterprise $17.50 (annual prices)",
    sortValue: n(5),
    sections: [
      { heading: "Who it suits", text: "Small teams and student projects that need a kanban board and little else. Teams that outgrow it usually move to Jira, which Atlassian also sells." },
    ],
    url: "https://trello.com/pricing",
  }),
  tool({
    slug: "notion", name: "Notion", org: "Notion",
    summary: `Docs, wikis and light databases. Plus is $10 a member a month on monthly billing, about ${inr(10)}; Business includes Notion AI credits at $20.`,
    category: "docs-wiki", model: "per-seat", free: true,
    freePlan: "512 MB storage, 5 MB uploads, 7-day page history; free Plus for students and educators",
    paidFrom: "Plus $10 per seat a month (monthly billing)", rupees: `About ${inr(10)} per seat a month (Business about ${inr(20)})`,
    billing: "Monthly; yearly saves up to 20%",
    plans: "Free · Plus $10 · Business $20 (includes AI credits) · Enterprise custom",
    sortValue: n(10),
    sections: [
      { heading: "The AI line", text: "Only Business and Enterprise include Notion AI credits (1,500 Standard and 500 Select per seat a month on Business). Free and Plus get a trial. If AI writing is why you want Notion, the real entry price is Business." },
      { heading: "Students", text: "Notion's Plus plan is free for one student or educator. Use your college email." },
    ],
    url: "https://www.notion.com/pricing",
  }),
  tool({
    slug: "airtable", name: "Airtable", org: "Airtable",
    summary: `Spreadsheet-database for trackers, research repositories and lightweight apps. Team is $20 a seat a month on annual billing, about ${inr(20)}.`,
    category: "docs-wiki", model: "per-seat", free: true,
    freePlan: "For individuals and very small teams; record and attachment limits apply",
    paidFrom: "Team $20 per seat a month, annual billing", rupees: `About ${inr(20)} per seat a month (Business about ${inr(45)})`,
    billing: "Annual prices shown",
    plans: "Free · Team $20 · Business $45 · Enterprise Scale custom",
    sortValue: n(20),
    sections: [
      { heading: "Who it suits", text: "PMs who need a structured tracker (feature requests, research notes, launch checklists) that non-technical colleagues can edit. At ₹1,800-plus a seat it costs more than Notion for docs-style use." },
    ],
    url: "https://www.airtable.com/pricing",
  }),
  tool({
    slug: "figma", name: "Figma", org: "Figma",
    summary: `The design tool most product teams share with designers. Viewers are free; a Professional editor seat is $12 a month on annual billing, about ${inr(12)}.`,
    category: "design-whiteboard", model: "per-seat", free: true,
    freePlan: "Free for individuals; unlimited free viewers on paid plans",
    paidFrom: "Professional editor $12 a month (annual) or $15 (monthly)", rupees: `About ${inr(12)} per editor a month on annual billing`,
    billing: "Monthly or annual; Organization annual only",
    plans: "Free · Professional $12 / $15 · Organization $45 per editor (annual)",
    sortValue: n(12),
    sections: [
      { heading: "Do PMs need a paid seat?", text: "Usually not. Viewers are free and can comment, so most PMs can work in the designers' files without a seat. Pay for an editor seat only if you prototype yourself." },
    ],
    url: "https://www.figma.com/pricing/",
  }),
  tool({
    slug: "miro", name: "Miro", org: "Miro",
    summary: `Online whiteboard for workshops, journey maps and planning. Starter is $8 a member a month on annual billing, about ${inr(8)}.`,
    category: "design-whiteboard", model: "per-seat", free: true,
    freePlan: "3 editable boards",
    paidFrom: "Starter $8 per member a month, billed yearly", rupees: `About ${inr(8)} per member a month (Business about ${inr(20)})`,
    billing: "Yearly prices shown; annual saves 20% over monthly",
    plans: "Free · Starter $8 · Business $20 · Enterprise custom from 30 members",
    sortValue: n(8),
    sections: [
      { heading: "Where Free runs out", text: "Three editable boards. Enough for one team's retro, roadmap and journey map; anything more needs Starter." },
    ],
    url: "https://miro.com/pricing/",
  }),
  tool({
    slug: "mixpanel", name: "Mixpanel", org: "Mixpanel",
    summary: `Event analytics with 1 million events a month free. Growth at 3 million events costs $75 a month on yearly billing, about ${inr(75)}.`,
    category: "product-analytics", model: "usage-based", free: true,
    freePlan: "Up to 1M events a month",
    paidFrom: "Growth: first 2M events free, then $75 a month at 3M events (yearly)", rupees: `About ${inr(75)} a month at 3M events; about ${inr(576)} at 10M`,
    billing: "Monthly or yearly; monthly costs more ($94 at 3M events)",
    plans: "Free · Growth (volume-priced, up to 70M events) · Enterprise custom",
    sortValue: n(75),
    sections: [
      { heading: "How the bill grows", text: `Mixpanel prices by events, not seats. Yearly billing: $75 a month at 3M events, $225 at 5M, $576 at 10M and $3,696 at 70M. In rupees that is roughly ${inr(225)} at 5M and ${inr(3696)} at 70M a month.` },
      { heading: "Startups", text: "Companies under five years old with up to $8M in total funding can get the first year free on Mixpanel's Startup plan." },
    ],
    url: "https://mixpanel.com/pricing/",
  }),
  tool({
    slug: "amplitude", name: "Amplitude", org: "Amplitude",
    summary: "Product analytics with 2 million events a month free forever, plus 10,000 session replays. Paid Plus starts at $0 and grows with volume.",
    category: "product-analytics", model: "usage-based", free: true,
    freePlan: "2M events a month and 10K session replays",
    paidFrom: "Plus starts at $0; you pay above 2M events (card required)", rupees: "Depends on event volume; Growth and Enterprise are quoted",
    billing: "Plus scales to 70M events and 700K monthly tracked users",
    plans: "Free · Plus (volume-priced) · Growth custom · Enterprise custom",
    sections: [
      { heading: "Free compared with Mixpanel", text: "Amplitude's free tier is double Mixpanel's (2M events against 1M) and includes session replay. For an early product, that is often a year or more of free analytics." },
    ],
    url: "https://amplitude.com/pricing",
  }),
  tool({
    slug: "posthog", name: "PostHog", org: "PostHog",
    summary: "Open-source product analytics, session replay, feature flags and surveys with generous free allowances and no seat fees. You pay per unit above the free tier.",
    category: "product-analytics", model: "usage-based", free: true,
    freePlan: "1M events, 5,000 recordings, 1M flag requests, 1,500 survey responses a month",
    paidFrom: "$0.00005 per event above 1M (falls with volume)", rupees: `About ${inr(50)} per extra million events at the first paid tier`,
    billing: "Monthly, usage-based, no per-seat charges",
    plans: "Pay-as-you-go per product; allowances reset monthly",
    sections: [
      { heading: "Why teams pick it", text: "No seat fees, so the whole company can look at dashboards, and feature flags plus experiments come in the same tool. Session replay is $0.005 per recording above the free 5,000." },
    ],
    url: "https://posthog.com/pricing",
  }),
  tool({
    slug: "contentsquare-hotjar", name: "Experience Analytics (Hotjar's parent)", org: "Contentsquare",
    summary: `Heatmaps and session analytics. hotjar.com/pricing now redirects to Contentsquare, whose Growth plan is $39 a month, about ${inr(39)}, with a free tier up to 200k sessions.`,
    category: "product-analytics", model: "flat", free: true,
    freePlan: "Up to 200k monthly sessions, 1 month of data, 1 project",
    paidFrom: "Growth $39 a month (struck-through $49)", rupees: `About ${inr(39)} a month`,
    billing: "Monthly or yearly (yearly saves 20%); billed in USD outside Europe",
    plans: "Free · Growth from $39 · Pro custom · Enterprise custom",
    sortValue: n(39),
    sections: [
      { heading: "Hotjar users", text: "Hotjar's pricing page now redirects here, so check which product your existing Hotjar plan maps to before you renew." },
    ],
    url: "https://contentsquare.com/pricing/",
  }),
  tool({
    slug: "aha-roadmaps", name: "Aha! Roadmaps", org: "Aha!",
    summary: `Dedicated roadmapping and strategy software. Starts at $59 a user a month, about ${inr(59)}, with no free plan.`,
    category: "roadmapping", model: "per-seat", free: false,
    freePlan: "None (free trial only)",
    paidFrom: "From $59 per user a month", rupees: `About ${inr(59)} per user a month`,
    billing: "See Aha!'s Roadmaps pricing page for plan terms",
    plans: "Roadmaps from $59 per user a month",
    sortValue: n(59),
    sections: [
      { heading: "Who it suits", text: "Product orgs with several PMs who need portfolio roadmaps, idea portals and strategy tied to releases. For a single PM, a Jira or Linear roadmap view is usually enough." },
    ],
    url: "https://www.aha.io/pricing",
  }),
  tool({
    slug: "productboard", name: "Productboard", org: "Productboard",
    summary: "Customer-feedback-driven roadmapping. Prices are not published; both plans need a demo or a sales call, with a 5-maker minimum.",
    category: ["roadmapping", "user-research"], model: "per-seat", free: false,
    freePlan: "None listed",
    paidFrom: "Not published (Business: request demo)", rupees: "Quoted by sales",
    billing: "Monthly or annual; AI credit top-ups $5 per 50 (monthly) or $60 per 600 (annual)",
    plans: "Business (5 makers minimum, 25 contributors) · Enterprise",
    sections: [
      { heading: "Before the sales call", text: "Business includes 5 makers, 25 contributors, 2 product portals and 500 Spark AI credits per maker a month. Go in knowing how many makers you need; the minimum is five." },
    ],
    url: "https://www.productboard.com/pricing/",
  }),
  tool({
    slug: "dovetail", name: "Dovetail", org: "Dovetail",
    summary: `Research repository for interviews and feedback. Bronze costs $4,800 a year for 5 users plus credits, about ${inr(4800)} a year.`,
    category: "user-research", model: "flat", free: false,
    freePlan: "None (Gold has a 30-day trial)",
    paidFrom: "Bronze $4,800 a year for 5 users, plus credits at 15 cents each", rupees: `About ${inr(4800)} a year, about ${inr(400)} a month`,
    billing: "Annual; card for Bronze, invoice for Silver and Gold",
    plans: "Bronze $4,800/yr (coming soon) · Silver and Gold via sales",
    sortValue: n(400),
    sections: [
      { heading: "Who it suits", text: "Teams running research every week, with a researcher or a PM who owns it. At about ₹37,000 a month for five people, a small team doing a few interviews a quarter is better off with Notion or Airtable." },
    ],
    url: "https://dovetail.com/pricing/",
  }),
  tool({
    slug: "maze", name: "Maze", org: "Maze",
    summary: "Unmoderated usability tests and surveys. The free plan allows 1 study a month with 5 seats; anything more is Enterprise pricing.",
    category: "user-research", model: "flat", free: true,
    freePlan: "1 study a month, 5 seats, no card needed",
    paidFrom: "Enterprise only, custom price", rupees: "Quoted by sales",
    billing: "Not stated",
    plans: "Free · Enterprise custom",
    sections: [
      { heading: "Who it suits", text: "A PM testing one flow a month can stay on Free indefinitely. There is no self-serve paid plan in between, so the next step is a sales conversation." },
    ],
    url: "https://maze.co/pricing/",
  }),
  tool({
    slug: "loom", name: "Loom", org: "Atlassian",
    summary: `Async screen recording for demos, bug reports and updates. Business is $18 a user a month, about ${inr(18)}; Starter is free with 5-minute recordings.`,
    category: "async-video", model: "per-seat", free: true,
    freePlan: "Up to 50 members, 25 videos each, 5-minute recordings at 720p",
    paidFrom: "Business $18 per user a month (monthly billing)", rupees: `About ${inr(18)} per user a month (Business + AI about ${inr(24)})`,
    billing: "Monthly; annual saves up to 17%",
    plans: "Starter $0 · Business $18 · Business + AI $24 · Enterprise custom",
    sortValue: n(18),
    sections: [
      { heading: "Who it suits", text: "Distributed teams that replace status meetings with short recordings. The 5-minute cap on Starter is the limit you hit first." },
    ],
    url: "https://www.loom.com/pricing",
  }),
];

export const pmTools: Directory = {
  slug: "pm-tools",
  shortTitle: "PM tools in rupees",
  h1: "Product management tools: prices in rupees, compared",
  metaTitle: "PM Tools Pricing in India (INR): Jira, Notion, Linear, Figma, Mixpanel & More",
  metaDescription:
    "What 19 product management tools cost in rupees: Jira, Linear, Notion, Figma, Miro, Mixpanel, Amplitude, PostHog, Aha! and more, with free-plan limits and GST, checked on each vendor's pricing page.",
  keywords: [
    "jira pricing india",
    "notion pricing india",
    "figma price in india",
    "linear app pricing",
    "mixpanel pricing india",
    "product management tools india",
    "miro pricing india",
    "asana pricing in inr",
    "clickup pricing india",
    "best free product management tools",
  ],
  intro: [
    "Most SaaS pricing pages show Indian visitors US dollars, and none of them mention GST. This table converts every plan into rupees at the RBI reference rate, shows where each free plan runs out, and flags the price traps (seat minimums, offer prices, the jump from free to everyone-paying).",
    "Grouped by what a product team actually buys: a tracker, a docs tool, design and whiteboards, analytics, roadmapping, research and async video.",
  ],
  entryNoun: "tool",
  entryNounPlural: "tools",
  columns: ["Category", "Free plan", "Paid from", "In rupees"],
  sortLabel: "Entry paid price in rupees",
  sortAscending: true,
  facets: [
    {
      key: "category",
      label: "Category",
      options: [
        { slug: "project-tracking", label: "Project tracking", title: "Project and issue tracking tools: prices in rupees", intro: "Trackers decide how a product team plans and ships. Trello is the cheapest paid option here; Jira's free plan covers 10 users, the most generous for teams." },
        { slug: "docs-wiki", label: "Docs and wikis", title: "Docs and wiki tools for product teams: prices in rupees" },
        { slug: "design-whiteboard", label: "Design and whiteboards", title: "Design and whiteboard tools: Figma and Miro prices in rupees" },
        { slug: "product-analytics", label: "Product analytics", title: "Product analytics tools: Mixpanel, Amplitude and PostHog pricing in India", intro: "Analytics tools charge by events, not seats, so the bill tracks your traffic. All four here have a free tier; Amplitude's (2M events) and PostHog's (1M events plus replays and flags) go furthest." },
        { slug: "roadmapping", label: "Roadmapping", title: "Roadmapping tools: Aha! and Productboard pricing" },
        { slug: "user-research", label: "User research", title: "User research tools: Dovetail, Maze and Productboard pricing" },
        { slug: "async-video", label: "Async video", title: "Async video tools for product teams" },
      ],
    },
    {
      key: "model",
      label: "How you pay",
      options: [
        { slug: "per-seat", label: "Per seat", title: "Per-seat PM tools: what each user costs in rupees" },
        { slug: "usage-based", label: "By usage", title: "Usage-priced product tools: pay for events, not seats" },
        { slug: "flat", label: "Flat or package", title: "Flat-priced product tools" },
      ],
    },
    {
      key: "free",
      label: "Free plan",
      options: [
        { slug: "has-free-plan", label: "Has a free plan", title: "Free product management tools and where their free plans stop", intro: "Every tool here has a free plan. The useful question is where it stops: users (Jira, 10), issues (Linear, 250), boards (Miro, 3) or events (Mixpanel, 1M)." },
        { slug: "no-free-plan", label: "No free plan", title: "PM tools with no free plan" },
      ],
    },
  ],
  entries,
  methodology: [
    "Prices were read on each vendor's own pricing page on 30 December 2026. Vendors show these pages in US dollars outside India; where a vendor bills Indian customers in rupees, your checkout may show a different figure.",
    "Rupee figures use the RBI reference rate of ₹93.64 per US dollar for 29 December 2026 and are rounded, before GST. Your card or bank adds its own conversion margin on top.",
    "We list the annual-billing price where the page shows only that, and say so. Offer prices are marked.",
  ],
  faqs: [
    { question: "What is the cheapest paid PM tool here?", answer: `Trello Standard at $5 a user a month on annual billing, about ${inr(5)} before GST.` },
    { question: "Is GST charged on Jira, Notion or Figma in India?", answer: GST_NOTE },
    { question: "Which tools are free for a small team?", answer: "Jira (up to 10 users), Trello (10 collaborators), Loom Starter (50 members, 5-minute videos), Mixpanel (1M events), Amplitude (2M events) and PostHog (1M events, no seat fees) all have free plans a small team can use for months." },
    { question: "Why do these pages show dollars?", answer: "Pricing pages localise by country. Outside India they show US dollars; some vendors bill Indian cards in rupees. We convert at the RBI reference rate so the figures are comparable." },
  ],
  updatedAt: C,
  related: ["saas-pricing", "hr-payroll-software"],
  schemaType: "SoftwareApplication",
  disclaimer: "NorthStar is independent and is not paid by any vendor listed here. Prices change often; confirm on the vendor's page before you buy.",
  entryTitle: (e) => `${e.name} Pricing in India (INR), Free Plan Limits`,
  faqFor: (e) => {
    const f = (l: string) => e.facts.find((x) => x.label === l)?.value;
    return [
      { question: `How much does ${e.name} cost in India?`, answer: `${f("Paid from")}. ${f("In rupees")}, before 18% GST.` },
      { question: `Is ${e.name} free?`, answer: f("Free plan") ?? "" },
    ];
  },
};
