import type { Directory, DirEntry } from "./types";

// Summer internship (SIP) stipends from each school's latest published
// figures, read on 30 Dec 2026. Schools publish in different units: some
// monthly, some for the whole two-month internship. We convert two-month
// totals to a monthly figure and say so on the row.

const C = "2026-12-30";

type S = {
  slug: string; school: string; programme: string; batch: string; summary: string; avg: string; median: string; highest: string; top10?: string;
  students: string; recruiters: string; product: string; unit: string; sortValue?: number; tier: string; batchKey: string; source: "official" | "news";
  sections: { heading: string; text: string }[]; url: string; label: string; extra?: { url: string; label: string }[];
};

const school = (s: S): DirEntry => ({
  slug: s.slug,
  name: `Summer internship stipends, ${s.batch}`,
  org: s.school,
  summary: s.summary,
  facts: [
    { label: "Programme", value: s.programme },
    { label: "Batch", value: s.batch },
    { label: "Average a month", value: s.avg },
    { label: "Median a month", value: s.median },
    { label: "Highest", value: s.highest },
    ...(s.top10 ? [{ label: "Top 10% average", value: s.top10 }] : []),
    { label: "Students and offers", value: s.students },
    { label: "Recruiters", value: s.recruiters },
    { label: "Product and tech roles", value: s.product },
    { label: "How the school reports it", value: s.unit },
  ],
  facets: { tier: s.tier, batch: s.batchKey, source: s.source },
  sortValue: s.sortValue,
  sections: s.sections,
  sourceUrl: s.url,
  sourceLabel: s.label,
  extraSources: s.extra,
  checkedOn: C,
});

const entries: DirEntry[] = [
  school({
    slug: "iim-bangalore", school: "IIM Bangalore", programme: "PGP and PGPBA", batch: "2026-28",
    summary: "608 students placed with 128 organisations; average stipend ₹1.95 lakh and median ₹2 lakh a month. Accenture Strategy was the biggest recruiter again.",
    avg: "₹1.95 lakh", median: "₹2 lakh", highest: "Not published",
    students: "608 students, 100% placed", recruiters: "128 organisations; about 40% first-time",
    product: "2025-27: 52 offers in IT, analytics and product management from 22 firms",
    unit: "Monthly", sortValue: 195000, tier: "iim", batchKey: "2026-28", source: "news",
    sections: [
      { heading: "Where the offers went", text: "Consulting took 308 offers (50.7%) in 2026-28, with Accenture Strategy making 123. For the 2025-27 batch, IIMB's own release counted 282 consulting offers out of 601 and 52 in IT, analytics and product management." },
      { heading: "For aspiring PMs", text: "IIMB is one of the few schools that reports product management as its own domain. About one in twelve 2025-27 offers sat in IT, analytics and product." },
    ],
    url: "https://news.careers360.com/iim-bangalore-pgp-pgpa-summer-placements-2028-100-percent-accenture-microsoft-goldman-sachs-iimb-top-recruiters-management-jobs",
    label: "Careers360 report on IIMB's 2026-28 release",
    extra: [{ url: "https://www.iimb.ac.in/iimb-summer-placements-2026", label: "IIMB release for 2025-27" }],
  }),
  school({
    slug: "iim-calcutta", school: "IIM Calcutta", programme: "MBA", batch: "2026-28",
    summary: "546 offers to 475 students from 156 companies; average ₹1.93 lakh and median ₹2 lakh a month. The 2025-27 batch's top domestic stipend was ₹4.5 lakh a month.",
    avg: "₹1.93 lakh", median: "₹2 lakh", highest: "2025-27: ₹4.5 lakh a month in India, ₹6 lakh international",
    students: "475 students, 546 offers", recruiters: "156 companies, 51 first-time",
    product: "Not split out; General Management and Marketing took 158 offers (28.9%)",
    unit: "Monthly", sortValue: 193000, tier: "iim", batchKey: "2026-28", source: "news",
    sections: [
      { heading: "Where the offers went", text: "Consulting 220 offers (40.3%), General Management and Marketing 158 (28.9%), Finance 127 (23.3%). IIM Calcutta remains the finance-heavy old IIM." },
    ],
    url: "https://insideiim.com/iim-calcutta-summer-placements-2026-28-100-placement-1-93-lakh-stipend",
    label: "InsideIIM report on IIM Calcutta 2026-28",
    extra: [{ url: "https://www.business-standard.com/india-news/iim-calcutta-achieves-100-summer-placements-top-stipend-6-lakh-125102700778_1.html", label: "Business Standard on the 2025-27 batch" }],
  }),
  school({
    slug: "xlri-jamshedpur", school: "XLRI Jamshedpur", programme: "PGDM (BM) and PGDM (HRM), Jamshedpur and Delhi NCR", batch: "2026-28",
    summary: "594 offers to 587 students from 106 organisations; highest ₹3.5 lakh, average ₹1.75 lakh and median ₹1.8 lakh a month.",
    avg: "₹1.75 lakh", median: "₹1.8 lakh", highest: "₹3.5 lakh a month", top10: "₹2.58 lakh a month (top 25%: ₹2.39 lakh)",
    students: "587 students, 594 offers", recruiters: "106 organisations, 32 first-time",
    product: "Not split out; e-commerce, technology and media took 19% of offers",
    unit: "Monthly", sortValue: 175000, tier: "other", batchKey: "2026-28", source: "news",
    sections: [
      { heading: "Year on year", text: "The 2025-27 batch, per XLRI's own release, averaged ₹1.6 lakh and a median of ₹1.55 lakh a month, with the same ₹3.5 lakh top stipend (JPMorgan Chase). So 2026-28 is up about 9% on the average and 16% on the median." },
      { heading: "Where the offers went", text: "Consulting 30%, FMCG, retail and consumer 21%, e-commerce, technology and media 19%. Product roles sit inside the technology share rather than being reported separately." },
    ],
    url: "https://insideiim.com/xlri-summer-placements-2026-28-average-stipend-1-75-lakh",
    label: "InsideIIM report on XLRI 2026-28",
    extra: [{ url: "https://www.bweducation.com/article/highest-stipend-rs-3-5-lpm-in-xlri-summer-internship-placements-579115", label: "XLRI's 2025-27 release (BW Education)" }],
  }),
  school({
    slug: "fms-delhi", school: "FMS Delhi", programme: "MBA", batch: "2026-28",
    summary: "All 282 students placed with 291 offers from 96 companies. The median works out to about ₹1.88 lakh a month and the top stipend to ₹3 lakh a month.",
    avg: "About ₹1.73 lakh (₹3.46 lakh for two months)", median: "About ₹1.88 lakh (₹3.76 lakh for two months)", highest: "₹6 lakh for two months (₹3 lakh a month)",
    students: "282 students, 291 offers", recruiters: "96 companies",
    product: "Product, operations and IT: 8% of accepted offers",
    unit: "Total for the two-month internship; monthly figures are our division by two", sortValue: 173000, tier: "other", batchKey: "2026-28", source: "news",
    sections: [
      { heading: "The fee comparison", text: "FMS's two-year fee is a fraction of the old IIMs', yet its median stipend matches IIM Calcutta's and IIMB's within about ₹12,000 a month. That is the core of the FMS return-on-investment argument." },
    ],
    url: "https://insideiim.com/fms-delhi-summer-placements-2026-28-stipend-top-recruiters-highlights",
    label: "InsideIIM report on FMS 2026-28",
  }),
  school({
    slug: "iim-lucknow", school: "IIM Lucknow", programme: "PGP and PGP-ABM", batch: "2025-27",
    summary: "IIM Lucknow's official report for 572 students: average ₹1.67 lakh, median ₹1.72 lakh and highest ₹3.95 lakh a month. Product, tech and analytics roles had a ₹1.75 lakh median.",
    avg: "₹1.67 lakh (up 16.5%)", median: "₹1.72 lakh (up 14.5%)", highest: "₹3.95 lakh a month (finance)", top10: "₹2.64 lakh a month",
    students: "572 students, 572 offers", recruiters: "Not stated; first-time recruiters include DE Shaw, Morgan Stanley, Salesforce, Nestle",
    product: "Product, Tech and Analytics: highest ₹2.25 lakh, median ₹1.75 lakh a month",
    unit: "Monthly", sortValue: 167000, tier: "iim", batchKey: "2025-27", source: "official",
    sections: [
      { heading: "Stipend by domain", text: "Finance had the highest stipend (₹3.95 lakh) but a ₹1.5 lakh median. Consulting had the highest median at ₹2 lakh. Product, Tech and Analytics came second on median at ₹1.75 lakh, ahead of sales, general management and operations." },
      { heading: "Newer figures", text: "News reports in late 2026 put the 2026-28 batch above 600 offers with an average of ₹1.72 lakh a month; IIM Lucknow's own report for that batch was not on its site when we checked." },
    ],
    url: "https://www.iiml.ac.in/sites/default/files/2026-03/IIML%20_Summer%20Placement%20Report.pdf",
    label: "IIM Lucknow summer placement report",
  }),
  school({
    slug: "spjimr", school: "SPJIMR Mumbai", programme: "PGDM and PGDM (BM)", batch: "Class of 2028",
    summary: "All 365 participants placed; median stipend ₹2 lakh a month, up 17%, and highest ₹3 lakh a month. FMCG was the largest sector.",
    avg: "Not reported", median: "₹2 lakh (up 17%)", highest: "₹3 lakh a month",
    students: "365 participants, all placed", recruiters: "Not stated",
    product: "Not split out; FMCG 33.1%, consulting 23.5%, BFSI 20.2%",
    unit: "Monthly", sortValue: 200000, tier: "other", batchKey: "2026-28", source: "news",
    sections: [
      { heading: "Read the median", text: "SPJIMR reports a median, not an average, so we sort it by the median. Its ₹2 lakh median equals IIM Calcutta's and IIMB's." },
    ],
    url: "https://campusutra.com/mba-summer-placements-iim-calcutta-bangalore-spjimr-xlri-fms",
    label: "Campusutra round-up of 2026-28 summer placements",
  }),
  school({
    slug: "mdi-gurgaon", school: "MDI Gurgaon", programme: "PGDM, PGDM-HRM and PGDM-BA", batch: "2025-27",
    summary: "MDI's official report: 519 students across three programmes, 117 companies, median ₹3 lakh and highest ₹5 lakh for the two-month internship.",
    avg: "About ₹1.4 lakh (₹2.81 lakh for two months; the overview shows ₹2.71 lakh)", median: "About ₹1.5 lakh (₹3 lakh for two months)", highest: "₹5 lakh for two months", top10: "₹4.55 lakh for two months",
    students: "519 students (PGDM 364, HRM 125, BA 30)", recruiters: "117 companies, 53 new; most from one firm: 45",
    product: "Technology, telecom and media 12.4%; e-commerce 3.9%",
    unit: "Total for the two-month internship; monthly figures are our division by two", sortValue: 140500, tier: "other", batchKey: "2025-27", source: "official",
    sections: [
      { heading: "HR students", text: "MDI's HRM batch is one of the largest in India. Its HR interns went mostly to conglomerates (32.7%) and FMCG (15.2%)." },
    ],
    url: "https://mdi.ac.in/resources/admin_uploads/placements/Summer_Placement_Report_2025-27.pdf",
    label: "MDI Gurgaon summer placement report 2025-27",
  }),
  school({
    slug: "iim-mumbai", school: "IIM Mumbai", programme: "MBA (OSCM, GM, SM)", batch: "Batch of 2027",
    summary: "IIM Mumbai's official SIP report: 529 students, 174 companies, median and average ₹2.5 lakh and highest ₹5 lakh. The report does not say whether these are monthly or for the whole internship.",
    avg: "₹2.5 lakh (period not stated)", median: "₹2.5 lakh (period not stated)", highest: "₹5 lakh (period not stated)", top10: "₹4.5 lakh",
    students: "529 students (OSCM 189, GM 314, SM 26)", recruiters: "174 companies, 47 new",
    product: "IT and analytics 6% of offers; Amazon, Apple and Microsoft among recruiters",
    unit: "In lakh; the report does not state the period", tier: "iim", batchKey: "2025-27", source: "official",
    sections: [
      { heading: "Comparing carefully", text: "If these are two-month totals, as at MDI and FMS, the monthly median is about ₹1.25 lakh. If they are monthly, IIM Mumbai would lead the old IIMs, which other reports do not support. We have not ranked it until the school clarifies." },
    ],
    url: "https://iimmumbai.ac.in/placement/storage/files/SIP_Report_Batch_of_2027.pdf",
    label: "IIM Mumbai SIP report, Batch of 2027",
  }),
  school({
    slug: "iim-indore", school: "IIM Indore", programme: "MBA (two-year and IPM dual degree)", batch: "2025-27",
    summary: "561 students placed. Reported highest ₹7.92 lakh, average ₹2.63 lakh and median ₹2.5 lakh, without a stated period.",
    avg: "₹2.63 lakh (period not stated)", median: "₹2.5 lakh (period not stated)", highest: "₹7.92 lakh (period not stated)",
    students: "561 students (476 MBA, 85 dual degree), 100% placed", recruiters: "Accenture, BCG and Deloitte among those named",
    product: "Not reported",
    unit: "Reported by Career Launcher and Cracku without a period; likely two-month totals", tier: "iim", batchKey: "2025-27", source: "news",
    sections: [
      { heading: "Comparing carefully", text: "IIM Indore's figures circulate without a unit. Read as two-month totals, the monthly median is about ₹1.25 lakh; we leave it unranked until the school's report states the period." },
    ],
    url: "https://www.careerlauncher.com/blogs/cat-mba/blacki-iims-summer-placement/",
    label: "Career Launcher round-up (Sep 2026)",
    extra: [{ url: "https://cracku.in/old-iims-summer-placements-2026/", label: "Cracku round-up (Nov 2026)" }],
  }),
  school({
    slug: "iim-ahmedabad", school: "IIM Ahmedabad", programme: "PGP (MBA)", batch: "2026-28",
    summary: "IIMA runs summer placements in clusters and does not publish stipend figures in its releases. Consulting, investment banking and e-commerce led the recruiter lists.",
    avg: "Not published", median: "Not published", highest: "Not published",
    students: "2025-27: 410 students placed through IIMA (batch 414)", recruiters: "Cluster 1: Accenture Strategy, Bain, BCG, McKinsey, Goldman Sachs, HSBC, JPMorgan; Cluster 2: Bloomberg, Amazon, Myntra",
    product: "Amazon and Myntra in Cluster 2",
    unit: "IIMA does not publish stipends", tier: "iim", batchKey: "2026-28", source: "news",
    sections: [
      { heading: "Why no numbers", text: "IIMA reports roles and recruiters by cluster but not stipends, so any IIMA stipend figure you see online is an estimate. We will add numbers only if IIMA publishes them." },
    ],
    url: "https://route99.in/iim-summer-placements-2026/",
    label: "Route99 summary of IIMA's cluster releases",
  }),
];

export const mbaStipends: Directory = {
  slug: "mba-summer-stipends",
  shortTitle: "MBA summer stipends",
  h1: "MBA summer internship stipends by B-school: IIMs, XLRI, FMS, MDI and SPJIMR",
  metaTitle: "MBA Summer Internship Stipends 2026-28: IIM, XLRI, FMS, MDI, SPJIMR Compared",
  metaDescription:
    "Average, median and highest summer internship stipends for 10 Indian B-schools, put on the same monthly basis, with product-role shares and the school report behind every number.",
  keywords: [
    "summer internship stipend iim",
    "xlri summer placement 2026",
    "iim summer placement 2026-28",
    "fms summer placement stipend",
    "mdi summer placement report",
    "spjimr summer placement 2026",
    "mba internship stipend india",
    "highest summer stipend mba india",
    "iim lucknow summer placement report",
  ],
  intro: [
    "Every B-school announces its summer placements in its own units: some monthly, some for the whole two-month internship, some as a median and some not at all. We put them on one monthly basis so you can compare, and we say on each row which way the school reported it.",
    "Where a school's own report is out, we use it. Where only news coverage of the school's release exists, we say so. Figures are the schools' own; none are audited.",
  ],
  entryNoun: "school",
  entryNounPlural: "schools",
  columns: ["Batch", "Average a month", "Median a month", "Highest"],
  sortLabel: "Average monthly stipend",
  sortAscending: false,
  facets: [
    {
      key: "tier",
      label: "School",
      options: [
        { slug: "iim", label: "IIMs", title: "IIM summer internship stipends compared", intro: "The IIMs report stipends very differently. IIMB, IIM Calcutta and IIM Lucknow give monthly figures; IIM Indore's and IIM Mumbai's circulate without a stated period; IIMA publishes none." },
        { slug: "other", label: "XLRI, FMS, MDI, SPJIMR", title: "Summer stipends at XLRI, FMS, MDI and SPJIMR" },
      ],
    },
    {
      key: "batch",
      label: "Batch",
      options: [
        { slug: "2026-28", label: "2026-28 batch", title: "Summer internship stipends for the 2026-28 MBA batch", intro: "The summer placements held in October and November 2026, for students who intern in April to June 2027." },
        { slug: "2025-27", label: "2025-27 batch", title: "Summer internship stipends for the 2025-27 MBA batch" },
      ],
    },
    {
      key: "source",
      label: "Source",
      options: [
        { slug: "official", label: "School's own report", title: "Summer stipends from schools' own placement reports" },
        { slug: "news", label: "News report of the release", title: "Summer stipends from news coverage of school releases" },
      ],
    },
  ],
  entries,
  methodology: [
    "Figures come from each school's latest summer placement report or release, read on 30 December 2026. Where the school's own PDF was available we used it; otherwise we used news coverage of the school's release and name the outlet.",
    "Schools that report stipends for the full two-month internship (FMS, MDI) are divided by two to give a monthly figure, and the row says so. Where a school does not state the period (IIM Indore, IIM Mumbai), we show the figure as printed and leave it out of the ranking.",
    "These are self-reported by the schools and not audited. Stipends are internship pay, not final placement salaries.",
  ],
  faqs: [
    { question: "Which B-school had the highest median summer stipend for 2026-28?", answer: "IIM Bangalore, IIM Calcutta and SPJIMR all reported a ₹2 lakh monthly median. FMS's works out to about ₹1.88 lakh a month and XLRI's is ₹1.8 lakh." },
    { question: "Why do some schools show ₹3 lakh and others ₹1.5 lakh for the same thing?", answer: "Some report the total for the two-month internship and some report a monthly figure. FMS's ₹3.76 lakh median is for two months, which is about ₹1.88 lakh a month." },
    { question: "Do schools report product management internships separately?", answer: "A few do. IIMB counted 52 offers in IT, analytics and product management for 2025-27; IIM Lucknow reported a ₹1.75 lakh median for product, tech and analytics roles. Most fold product into technology or general management." },
  ],
  updatedAt: C,
  related: ["executive-programmes", "pm-courses"],
  schemaType: "Thing",
  disclaimer: "Figures are as published by each school or reported from its release. NorthStar is independent and not affiliated with any school listed.",
  entryTitle: (e) => `${e.org} Summer Placements ${e.facts.find((f) => f.label === "Batch")?.value ?? ""}: Stipends and Recruiters`,
  faqFor: (e) => {
    const f = (l: string) => e.facts.find((x) => x.label === l)?.value;
    return [
      { question: `What is the average summer stipend at ${e.org}?`, answer: `${f("Average a month")} for the ${f("Batch")} batch. ${f("How the school reports it")}.` },
      { question: `What was the highest summer stipend at ${e.org}?`, answer: f("Highest") ?? "" },
      { question: `How many ${e.org} students got summer internships?`, answer: f("Students and offers") ?? "" },
    ];
  },
};
