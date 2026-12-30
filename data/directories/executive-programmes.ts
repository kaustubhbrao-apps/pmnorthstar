import type { Directory, DirEntry } from "./types";

// Every fee, date and rule below was read on the institute's own page or the
// page of its named delivery partner on 30 Dec 2026. Fees are quoted the way
// the page quotes them (before GST unless it says otherwise).

const C = "2026-12-30";

const entries: DirEntry[] = [
  {
    slug: "iim-indore-certificate-programme-product-management",
    name: "Certificate Programme in Product Management",
    org: "IIM Indore",
    summary:
      "An 8-month Sunday programme with about 100 hours of live online classes and a 3-day module on the Indore campus, for people with at least two years of full-time work.",
    facts: [
      { label: "Institute", value: "IIM Indore" },
      { label: "Fee", value: "₹2,59,600 including 18% GST, plus ₹2,500 application fee" },
      { label: "Duration", value: "8 months, about 100 hours (around 80 sessions of 75 minutes)" },
      { label: "Format", value: "Hybrid: live online plus a 3-day campus module" },
      { label: "Schedule", value: "Sundays, 9:00 AM to 1:15 PM IST" },
      { label: "Next batch", value: "Batch 1 started 18 Oct 2026 (applications closed 7 Oct 2026)" },
      { label: "Eligibility", value: "Graduate or 10+2+3 diploma with 50% marks and 2+ years of full-time work after graduation" },
      { label: "Delivery partner", value: "HCL GUVI (technical and student support)" },
    ],
    facets: { institute: "iim-indore", focus: "product-management", fee: "2-3-lakh", format: "hybrid", duration: "7-9-months" },
    sortValue: 220000,
    status: "closed",
    statusNote: "Batch 1 is running. Watch the page for Batch 2.",
    sections: [
      {
        heading: "How the fee is paid",
        text: "The page lists ₹2,59,600 with GST already inside it, paid as four instalments of ₹54,375 after a ₹2,500 application fee that is not refunded. Take the GST out and the fee is about ₹2.2 lakh, which puts it in the same band as IIM Lucknow and IIM Calcutta. HCL GUVI arranges EMI and loans; the institute does not manage those.",
      },
      {
        heading: "Who it suits",
        text: "Someone two or more years into a job who can give up Sunday mornings for eight months and wants an IIM name on a product certificate. The 75-minute session format is closer to an MBA classroom than to a recorded course, and the campus module makes it a real cohort.\n\nInternships and trainee roles do not count towards the two years, so freshers and final-year students are not eligible.",
      },
    ],
    sourceUrl: "https://iimidr.ac.in/?p=24638",
    sourceLabel: "IIM Indore programme page",
    checkedOn: C,
  },
  {
    slug: "iim-bangalore-product-management",
    name: "Product Management (open programme)",
    org: "IIM Bangalore",
    summary:
      "A three-day, in-person open programme on the IIMB campus for mid-career and senior people in product and B2C roles. The shortest and cheapest IIM product course in this list.",
    facts: [
      { label: "Institute", value: "IIM Bangalore" },
      { label: "Fee", value: "₹90,000 + GST non-residential; ₹1,06,500 + GST residential" },
      { label: "Duration", value: "3 days" },
      { label: "Format", value: "On campus (IIMB, Bengaluru)" },
      { label: "Schedule", value: "Full days, 7 to 9 Dec 2026 for Batch 2" },
      { label: "Next batch", value: "Batch 2 ran 7 to 9 Dec 2026; next dates not yet listed" },
      { label: "Eligibility", value: "Mid-career professionals, executives, founders and senior leaders in product and B2C" },
      { label: "Delivery partner", value: "None; run by IIMB Executive Education" },
    ],
    facets: { institute: "iim-bangalore", focus: "product-management", fee: "under-1-lakh", format: "on-campus", duration: "under-3-months" },
    sortValue: 90000,
    status: "closed",
    statusNote: "Batch 2 has run. IIMB repeats open programmes, so check the page for the next dates.",
    sections: [
      {
        heading: "What the money buys",
        text: "Three days of lectures, discussion and case analysis with IIMB faculty, and a certificate of participation. With 18% GST the non-residential seat comes to about ₹1,06,200 and the residential seat to about ₹1,25,670. Paying by the early-bird date takes 10% off, and three or more people from one company get a further 5% group discount.",
      },
      {
        heading: "Who it suits",
        text: "A working PM or product lead whose company will sponsor a short course and who wants faculty time without a months-long commitment. It is a sharpening course, not a career switch: there is no capstone, no assessment and no long cohort.",
      },
    ],
    sourceUrl: "https://eep.iimb.ac.in/course/product-management/",
    sourceLabel: "IIMB Executive Education page",
    checkedOn: C,
  },
  {
    slug: "iim-calcutta-ai-powered-product-management",
    name: "AI-Powered Product Management (AIPPM)",
    org: "IIM Calcutta",
    summary:
      "A 9-month Sunday programme with live online classes and two 2-day campus visits, for graduates with three or more years of work. The priciest IIM product programme in this list.",
    facts: [
      { label: "Institute", value: "IIM Calcutta" },
      { label: "Fee", value: "₹2,97,500 + applicable taxes" },
      { label: "Duration", value: "9 months" },
      { label: "Format", value: "Hybrid: live online plus two campus visits of 2 days each" },
      { label: "Schedule", value: "Sundays, 9:30 AM to 12:30 PM" },
      { label: "Next batch", value: "Tentative start January 2027" },
      { label: "Eligibility", value: "Graduate or 10+2+3 diploma in any discipline with 3+ years of work" },
      { label: "Delivery partner", value: "Applications run through TimesPro" },
    ],
    facets: { institute: "iim-calcutta", focus: ["product-management", "ai-analytics"], fee: "2-3-lakh", format: "hybrid", duration: "7-9-months" },
    sortValue: 297500,
    status: "open",
    statusNote: "Tentative January 2027 start.",
    sections: [
      {
        heading: "What it costs in full",
        text: "At 18% GST the fee comes to about ₹3,51,050, which puts this above every other IIM product programme listed here. You pay for four campus days across two visits and a Joka cohort, plus a curriculum built around AI from the start rather than added as one module.",
      },
      {
        heading: "Who it suits",
        text: "A product manager or engineer three or more years in who wants to own AI features and can travel to Kolkata twice. The three-year floor keeps out freshers and makes the cohort more senior than most online programmes.",
      },
    ],
    sourceUrl: "https://www.iimcal.ac.in/ldp/ai-powered-product-management-aippm",
    sourceLabel: "IIM Calcutta programme page",
    checkedOn: C,
  },
  {
    slug: "iim-lucknow-data-driven-product-management",
    name: "Executive Programme in Data Driven Product Management in the Age of AI",
    org: "IIM Lucknow",
    summary:
      "A 10-month live online programme on Sunday evenings with a three-day immersion at IIM Lucknow's Noida campus. Open to graduates with one year of work.",
    facts: [
      { label: "Institute", value: "IIM Lucknow" },
      { label: "Fee", value: "₹2,35,000 + GST" },
      { label: "Duration", value: "10 months" },
      { label: "Format", value: "Hybrid: live online plus a 3-day immersion at the Noida campus" },
      { label: "Schedule", value: "Sundays, 6:45 PM to 9:45 PM" },
      { label: "Next batch", value: "Batch 14 starts 18 Dec 2026" },
      { label: "Eligibility", value: "Graduate or diploma with 1+ year of work (the FAQ adds 50% marks)" },
      { label: "Delivery partner", value: "Emeritus" },
    ],
    facets: { institute: "iim-lucknow", focus: ["product-management", "ai-analytics"], fee: "2-3-lakh", format: "hybrid", duration: "10-12-months" },
    sortValue: 235000,
    status: "open",
    statusNote: "Batch 14 starts 18 Dec 2026; later batches follow.",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹2,77,300 with 18% GST. The fourteenth batch says this programme runs often, so missing one intake costs a few months, not a year.",
      },
      {
        heading: "Who it suits",
        text: "Someone in their first few years of work who wants a long, structured programme and a campus stop in Noida, not Lucknow, which is easier from Delhi NCR. Sunday evening classes leave the weekend days free.",
      },
    ],
    sourceUrl: "https://iiml.emeritus.org/iiml-executive-programme-in-data-driven-product-management/index.php",
    sourceLabel: "IIM Lucknow programme page (Emeritus)",
    checkedOn: C,
  },
  {
    slug: "iim-kozhikode-advanced-product-management",
    name: "Professional Certificate Programme in Advanced Product Management",
    org: "IIM Kozhikode",
    summary:
      "An 8-month programme of 21 live three-hour Sunday sessions and a 2-day campus immersion, for people with at least five years of full-time work.",
    facts: [
      { label: "Institute", value: "IIM Kozhikode" },
      { label: "Fee", value: "₹1,95,000 + GST, including the ₹8,000 application fee" },
      { label: "Duration", value: "8 months (Batch 7 ends June 2027)" },
      { label: "Format", value: "Hybrid: 21 live online sessions plus 2 days on campus" },
      { label: "Schedule", value: "Sundays, 9:00 AM to 12:00 PM" },
      { label: "Next batch", value: "Batch 7 applications closed around 31 Oct 2026" },
      { label: "Eligibility", value: "Bachelor's degree or 10+2+3 diploma with 5+ years of full-time work" },
      { label: "Delivery partner", value: "TimesPro" },
    ],
    facets: { institute: "iim-kozhikode", focus: "product-management", fee: "1-2-lakh", format: "hybrid", duration: "7-9-months" },
    sortValue: 195000,
    status: "closed",
    statusNote: "Batch 7 is under way; Batch 8 has not been announced yet.",
    sections: [
      {
        heading: "How the fee is paid",
        text: "₹8,000 at application, then three instalments of ₹46,500 and a last one of ₹47,500, each plus GST. With 18% GST the whole fee is about ₹2,30,100.",
      },
      {
        heading: "Who it suits",
        text: "An experienced manager moving into product, or a PM who wants a senior cohort. The five-year floor is the highest of any product programme here, so it is not for early-career switchers; IIMK's other product programme with Emeritus takes any graduate.",
      },
    ],
    sourceUrl: "https://iimk.ac.in/uploads/courseDetails/1441090872_2026-06-17_03-32-41.pdf",
    sourceLabel: "IIM Kozhikode brochure (Batch 7)",
    checkedOn: C,
  },
  {
    slug: "iim-kozhikode-professional-certificate-product-management",
    name: "Professional Certificate Programme in Product Management",
    org: "IIM Kozhikode",
    summary:
      "A 39-week, mostly recorded online programme with weekend office hours and two live faculty sessions. Open enrolment for any graduate, with an optional day on campus.",
    facts: [
      { label: "Institute", value: "IIM Kozhikode" },
      { label: "Fee", value: "₹1,99,900 + GST" },
      { label: "Duration", value: "39 weeks, about 5 hours a week" },
      { label: "Format", value: "Online (recorded lectures, weekend office hours, 2 live faculty sessions); optional 1-day campus visit" },
      { label: "Schedule", value: "Self-paced through the week; office hours on weekends" },
      { label: "Next batch", value: "Starts 22 Dec 2026" },
      { label: "Eligibility", value: "Any graduate or 10+2+3 diploma holder" },
      { label: "Delivery partner", value: "Emeritus" },
    ],
    facets: { institute: "iim-kozhikode", focus: "product-management", fee: "1-2-lakh", format: "online", duration: "7-9-months" },
    sortValue: 199900,
    status: "open",
    statusNote: "First come, first served; next batch 22 Dec 2026.",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹2,35,882 with 18% GST. The campus day is optional and extra: ₹13,000 a day on twin sharing or ₹15,000 single, plus taxes. You need 70% across assessments to get the IIMK certificate.",
      },
      {
        heading: "Who it suits",
        text: "A fresher-to-early-career learner with no work-experience bar to clear who is comfortable learning from recordings. If live classes matter more to you than flexibility, IIMK's Advanced programme or IIM Indore's are closer to a classroom.",
      },
    ],
    sourceUrl: "https://iimk.ac.in/uploads/courseDetails/72308317_2026-09-30_05-20-24.pdf",
    sourceLabel: "IIM Kozhikode brochure",
    extraSources: [
      { url: "https://iimkozhikode.emeritus.org/iimk-professional-certificate-programme-in-product-management", label: "Programme page (Emeritus)" },
    ],
    checkedOn: C,
  },
  {
    slug: "iim-trichy-product-management-agentic-ai",
    name: "Certificate Programme in Product Management in the Agentic AI Era",
    org: "IIM Tiruchirappalli",
    summary:
      "A 6-month, 60-hour live online programme on Sunday mornings, open to any graduate. The fee is not printed on the programme page.",
    facts: [
      { label: "Institute", value: "IIM Tiruchirappalli" },
      { label: "Fee", value: "Not shown on the programme page" },
      { label: "Duration", value: "6 months, 60 hours" },
      { label: "Format", value: "Online: live sessions, direct to device" },
      { label: "Schedule", value: "Sundays, 9:30 AM to 12:45 PM" },
      { label: "Next batch", value: "Batch 4 started 17 Oct 2026" },
      { label: "Eligibility", value: "Graduate in any stream" },
      { label: "Delivery partner", value: "Masai (Nolan Edutech) for marketing, fees and tech support" },
    ],
    facets: { institute: "iim-trichy", focus: ["product-management", "ai-analytics"], format: "online", duration: "4-6-months" },
    status: "closed",
    statusNote: "Batch 4 started in October 2026.",
    sections: [
      {
        heading: "Who it suits",
        text: "A graduate with any background who wants live IIM classes without travel and without a work-experience bar. At 60 hours it is shorter than IIM Indore's 100 or IIM Calcutta's nine months, so treat it as a foundation course.",
      },
      {
        heading: "Before you apply",
        text: "Ask Masai for the full fee in writing, with GST, before you pay a booking amount, since the programme page does not show it.",
      },
    ],
    sourceUrl: "https://www.iimtrichy.ac.in/pmaai-04",
    sourceLabel: "IIM Trichy programme page",
    checkedOn: C,
  },
  {
    slug: "isb-online-product-management-with-ai",
    name: "Product Management with AI (16 weeks)",
    org: "ISB Online",
    summary:
      "A 16-week online certificate with recorded lessons, a few live expert sessions and two live AI product labs, for graduates with a year of work.",
    facts: [
      { label: "Institute", value: "Indian School of Business (ISB Online)" },
      { label: "Fee", value: "₹1,59,900 + GST" },
      { label: "Duration", value: "16 weeks, 4 to 6 hours a week" },
      { label: "Format", value: "Online: recorded videos, live expert sessions, 2 live AI labs, weekly live doubt sessions" },
      { label: "Schedule", value: "Self-paced with scheduled live sessions" },
      { label: "Next batch", value: "Start date not shown on the page" },
      { label: "Eligibility", value: "Any graduate or diploma holder with 1+ year of work" },
      { label: "Delivery partner", value: "Emeritus" },
    ],
    facets: { institute: "isb", focus: ["product-management", "ai-analytics"], fee: "1-2-lakh", format: "online", duration: "4-6-months" },
    sortValue: 159900,
    status: "unclear",
    statusNote: "The page shows no start date; ask the admissions team.",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹1,88,682 with 18% GST. ISB grants the certificate at a 70% score across required assignments.",
      },
      {
        heading: "Who it suits",
        text: "Someone who wants the ISB name and a short, flexible course. The page itself is inconsistent on how many live sessions there are (three in one place, five in another), so check before you enrol if live contact matters to you.",
      },
    ],
    sourceUrl: "https://online-er.isb.edu/product-management/index.php",
    sourceLabel: "ISB Online programme page",
    checkedOn: C,
  },
  {
    slug: "isb-professional-certificate-product-management-with-ai",
    name: "Professional Certificate in Product Management with AI (28 weeks)",
    org: "ISB Online",
    summary:
      "The longer of ISB's two online product certificates: 28 weeks, 200+ recorded videos, four live AI labs and weekly live doubt sessions. Open to any graduate.",
    facts: [
      { label: "Institute", value: "Indian School of Business (ISB Online)" },
      { label: "Fee", value: "₹2,71,900 + GST" },
      { label: "Duration", value: "28 weeks, 4 to 6 hours a week" },
      { label: "Format", value: "Online: 200+ recorded videos, 4 live AI labs, weekly live doubt sessions" },
      { label: "Schedule", value: "Self-paced with scheduled live sessions" },
      { label: "Next batch", value: "Start date not shown on the page" },
      { label: "Eligibility", value: "Any graduate or diploma holder" },
      { label: "Delivery partner", value: "Emeritus" },
    ],
    facets: { institute: "isb", focus: ["product-management", "ai-analytics"], fee: "2-3-lakh", format: "online", duration: "7-9-months" },
    sortValue: 271900,
    status: "unclear",
    statusNote: "The page shows no start date; ask the admissions team.",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹3,20,842 with 18% GST, which is more than IIM Calcutta's hybrid programme before tax. The page says ISB faculty do not take the live sessions; programme leaders and industry experts do.",
      },
      {
        heading: "16 weeks or 28 weeks?",
        text: "The 16-week version costs ₹1,12,000 less before GST and asks for a year of work. The 28-week version has no work bar and twice the live labs. If you already work in tech, the shorter one covers the core; the longer one suits a career switcher who wants more practice.",
      },
    ],
    sourceUrl: "https://programs.emeritus.org/isb/professional-certificate-in-product-management/index.php",
    sourceLabel: "ISB Online programme page (Emeritus)",
    checkedOn: C,
  },
  {
    slug: "iit-kanpur-professional-certificate-product-management",
    name: "Professional Certificate Program in Product Management",
    org: "IIT Kanpur (EICTA)",
    summary:
      "A 6-month live online programme with 72+ hours of classes, a capstone and a 2-day visit to IIT Kanpur, issued by the institute's EICTA consortium.",
    facts: [
      { label: "Institute", value: "IIT Kanpur, through the EICTA consortium" },
      { label: "Fee", value: "₹1,50,000 + GST" },
      { label: "Duration", value: "6 months" },
      { label: "Format", value: "Hybrid: live online classes plus a 2-day campus visit" },
      { label: "Schedule", value: "30+ live sessions; days not stated" },
      { label: "Next batch", value: "Not shown on the page" },
      { label: "Eligibility", value: "Not stated on the page" },
      { label: "Delivery partner", value: "EICTA (IITK Foundation)" },
    ],
    facets: { institute: "iit-kanpur", focus: "product-management", fee: "1-2-lakh", format: "hybrid", duration: "4-6-months" },
    sortValue: 150000,
    status: "unclear",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹1,77,000 with 18% GST, the lowest fee in this list for a programme with a campus visit.",
      },
      {
        heading: "Who it suits",
        text: "An engineer or analyst who wants an IIT name and live teaching at a lower price than the IIM hybrids. The programme page says 6 months in one place and 8 in another, so confirm the length.",
      },
    ],
    sourceUrl: "https://eicta.iitk.ac.in/professional-certificate-program-in-product-management",
    sourceLabel: "EICTA, IIT Kanpur programme page",
    extraSources: [
      { url: "https://www.eicta.iitk.ac.in/knowledge-hub/product-management/eicta-iitk-product-management-course-fees-duration", label: "EICTA fee page" },
    ],
    checkedOn: C,
  },
  {
    slug: "iit-delhi-executive-programme-tech-product-management",
    name: "Executive Programme in Tech Product Management (EPTPM)",
    org: "IIT Delhi (CEP)",
    summary:
      "A 6-month direct-to-device live online programme from IIT Delhi's Continuing Education Programme, run by the Department of Management Studies. Batch 4 opened in July 2026.",
    facts: [
      { label: "Institute", value: "IIT Delhi, Continuing Education Programme" },
      { label: "Fee", value: "₹1,60,000 + GST in the last published brochure" },
      { label: "Duration", value: "6 months, 145+ hours of learning (Batch 4)" },
      { label: "Format", value: "Online: live direct-to-device sessions; optional 1-day campus visit" },
      { label: "Schedule", value: "Saturdays, 10:00 AM to 1:30 PM in the published brochure" },
      { label: "Next batch", value: "Batch 4 applications closed 24 Jul 2026" },
      { label: "Eligibility", value: "Graduates and diploma holders; some work or project experience preferred" },
      { label: "Delivery partner", value: "TimesPro (loans and EMI)" },
    ],
    facets: { institute: "iit-delhi", focus: "product-management", fee: "1-2-lakh", format: "online", duration: "4-6-months" },
    sortValue: 160000,
    status: "closed",
    statusNote: "Batch 4 has started. The fee shown is from the earlier brochure; check the Batch 5 brochure when it is out.",
    sections: [
      {
        heading: "Who it suits",
        text: "A graduate who wants an IIT Delhi certificate and live Saturday classes, at one of the lower fees here (about ₹1,88,800 with GST in the published brochure). No minimum work experience, which makes it one of the few options open to final-year students and freshers.",
      },
    ],
    sourceUrl: "https://owncloud.iitd.ac.in/nextcloud/index.php/s/P4kMK2P4JBDttqN/download/IITD%20EPTPM.pdf",
    sourceLabel: "IIT Delhi CEP brochure",
    extraSources: [
      {
        url: "https://www.outlookbusiness.com/spotlight/news-wire/cep-iit-delhi-announces-admissions-for-the-4th-batch-of-its-executive-programme-in-tech-product-management",
        label: "Batch 4 announcement, Outlook Business, 22 Jul 2026",
      },
    ],
    checkedOn: C,
  },
  {
    slug: "iit-kharagpur-building-ai-products",
    name: "Executive PG Certificate in Building AI Products, Systems & Services",
    org: "IIT Kharagpur",
    summary:
      "A 6-month live online weekend programme on building AI products, priced at ₹1,99,000 with taxes included and open to any graduate with 50% marks.",
    facts: [
      { label: "Institute", value: "IIT Kharagpur" },
      { label: "Fee", value: "₹1,99,000 including taxes; ₹10,000 books a seat" },
      { label: "Duration", value: "6 months" },
      { label: "Format", value: "Online: fully live on weekends; graduation ceremony on campus" },
      { label: "Schedule", value: "Weekend batches" },
      { label: "Next batch", value: "Last batch started 30 Sep 2026" },
      { label: "Eligibility", value: "Graduate with at least 50% marks" },
      { label: "Delivery partner", value: "Run by IIT Kharagpur's online programmes office" },
    ],
    facets: { institute: "iit-kharagpur", focus: ["product-management", "ai-analytics"], fee: "1-2-lakh", format: "online", duration: "4-6-months" },
    sortValue: 168644,
    status: "closed",
    statusNote: "The September 2026 batch has started.",
    sections: [
      {
        heading: "What it costs in full",
        text: "₹1,99,000 is the full price with tax, so before GST it is about ₹1,68,600. EMI plans start at ₹6,825 a month.",
      },
      {
        heading: "Who it suits",
        text: "A builder more than a manager: the programme is pitched at designing AI systems and services, so engineers moving towards product get the most from it.",
      },
    ],
    sourceUrl: "https://online.iitkgp.ac.in/blog/complete-guide-iit-kgp-building-ai-products-program",
    sourceLabel: "IIT Kharagpur online programmes guide (updated 8 Dec 2026)",
    checkedOn: C,
  },
  {
    slug: "iim-ahmedabad-executive-programme-ai-for-business",
    name: "Executive Programme in AI for Business",
    org: "IIM Ahmedabad",
    summary:
      "IIMA's blended AI programme: 64 sessions over about seven months, Sunday afternoons online plus campus modules in Ahmedabad. Batch 2 filled up early.",
    facts: [
      { label: "Institute", value: "IIM Ahmedabad" },
      { label: "Fee", value: "₹3,20,000 + 18% GST" },
      { label: "Duration", value: "64 sessions over 6 to 7 months" },
      { label: "Format", value: "Hybrid: weekly live online sessions (not recorded) plus campus modules" },
      { label: "Schedule", value: "Sundays, 3:00 PM to 6:00 PM" },
      { label: "Next batch", value: "Batch 2 runs 12 Oct 2026 to 8 May 2027; admissions closed" },
      { label: "Eligibility", value: "Graduate with 50% marks and 3+ years in IT or a related technical or business role" },
      { label: "Delivery partner", value: "VC Now (online platform)" },
    ],
    facets: { institute: "iim-ahmedabad", focus: "ai-analytics", fee: "3-lakh-plus", format: "hybrid", duration: "7-9-months" },
    sortValue: 320000,
    status: "closed",
    statusNote: "Batch 2 was oversubscribed and closed on 18 Sep 2026.",
    sections: [
      {
        heading: "What it costs in full",
        text: "₹3,77,600 with 18% GST. Sessions are not recorded, so missing a Sunday means missing the class.",
      },
      {
        heading: "Who it suits",
        text: "A manager three or more years into a tech or business role who wants IIMA's name on an AI strategy programme and can attend live every week. It is a business programme about using AI, not a coding course.",
      },
    ],
    sourceUrl: "https://exed.iima.ac.in/executive-ai-business-programme",
    sourceLabel: "IIMA Executive Education page",
    checkedOn: C,
  },
  {
    slug: "iim-bangalore-business-analytics-ai",
    name: "Business Analytics & Artificial Intelligence (BAAI)",
    org: "IIM Bangalore",
    summary:
      "IIMB's long-running hybrid analytics programme, now in its 17th batch. The most expensive entry here at ₹8,65,000 before GST.",
    facts: [
      { label: "Institute", value: "IIM Bangalore" },
      { label: "Fee", value: "₹8,65,000 + GST (non-residential)" },
      { label: "Duration", value: "About 8.5 months (15 Jul 2026 to 27 Mar 2027)" },
      { label: "Format", value: "Hybrid, with sessions at the IIMB campus" },
      { label: "Schedule", value: "Published only as an image on the page" },
      { label: "Next batch", value: "Batch 17 runs Jul 2026 to Mar 2027; next intake usually opens around April" },
      { label: "Eligibility", value: "Bachelor's degree with mathematics as a subject; 3 years of work preferred" },
      { label: "Delivery partner", value: "None; run by IIMB Executive Education" },
    ],
    facets: { institute: "iim-bangalore", focus: "ai-analytics", fee: "3-lakh-plus", format: "hybrid", duration: "7-9-months" },
    sortValue: 865000,
    status: "closed",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹10,20,700 with 18% GST, more than many one-year MBA fees. You pay for a deep quantitative curriculum and time on the IIMB campus.",
      },
      {
        heading: "Who it suits",
        text: "Someone heading into analytics leadership who studied maths at degree level; the page asks for it. Product managers who want to read data rather than model it will find IIM Lucknow's or IIM Calcutta's product programmes a better fit.",
      },
    ],
    sourceUrl: "https://eep.iimb.ac.in/course/business-analytics-artificial-intelligence-BAAI/",
    sourceLabel: "IIMB Executive Education page",
    checkedOn: C,
  },
  {
    slug: "iim-calcutta-advanced-programme-business-analytics",
    name: "Advanced Programme on Business Analytics (APBA)",
    org: "IIM Calcutta",
    summary:
      "A one-year programme with Sunday online classes and two 3-day campus visits, for employed graduates with three years of work.",
    facts: [
      { label: "Institute", value: "IIM Calcutta" },
      { label: "Fee", value: "₹5,64,000 + applicable taxes" },
      { label: "Duration", value: "1 year" },
      { label: "Format", value: "Hybrid: online classes plus two campus visits of 3 days each" },
      { label: "Schedule", value: "Sundays, 9:00 AM to 12:00 PM" },
      { label: "Next batch", value: "Tentative start January 2027" },
      { label: "Eligibility", value: "Graduate or postgraduate with 50% marks, 3+ years of work, currently employed" },
      { label: "Delivery partner", value: "Applications run through TimesPro" },
    ],
    facets: { institute: "iim-calcutta", focus: "ai-analytics", fee: "3-lakh-plus", format: "hybrid", duration: "10-12-months" },
    sortValue: 564000,
    status: "open",
    statusNote: "Tentative January 2027 start.",
    sections: [
      {
        heading: "What it costs in full",
        text: "About ₹6,65,520 with 18% GST. IIMC asks applicants to be comfortable with school-level maths and screens every application.",
      },
      {
        heading: "Who it suits",
        text: "An employed professional who wants a full year of analytics with six days on the Joka campus, and who can keep Sunday mornings free all year.",
      },
    ],
    sourceUrl: "https://www.iimcal.ac.in/ldp/advanced-programme-business-analytics-apba",
    sourceLabel: "IIM Calcutta programme page",
    checkedOn: C,
  },
  {
    slug: "xlri-postgraduate-certificate-business-analytics",
    name: "Postgraduate Certificate in Business Analytics (PGCBA)",
    org: "XLRI Jamshedpur",
    summary:
      "A 12-month weekend programme with live online classes and a 5-day immersion at XLRI Jamshedpur, AICTE approved, for graduates with a year of work.",
    facts: [
      { label: "Institute", value: "XLRI Jamshedpur" },
      { label: "Fee", value: "₹4,03,000 on the Imarticus page (₹3,000 application, 4 × ₹90,000, then ₹40,000)" },
      { label: "Duration", value: "12 months" },
      { label: "Format", value: "Hybrid: live online plus a 5-day campus immersion" },
      { label: "Schedule", value: "Saturdays 6:30 to 9:30 PM and Sundays 3:00 to 6:00 PM IST" },
      { label: "Next batch", value: "Not shown on the page" },
      { label: "Eligibility", value: "Degree in engineering, science, commerce or business, 1+ year of work, SOP and interview" },
      { label: "Delivery partner", value: "Imarticus Learning (TalentSprint ran earlier batches)" },
    ],
    facets: { institute: "xlri", focus: "ai-analytics", fee: "3-lakh-plus", format: "hybrid", duration: "10-12-months" },
    sortValue: 400000,
    status: "unclear",
    sections: [
      {
        heading: "The fee, carefully",
        text: "The Imarticus page totals ₹4,03,000 and does not say whether GST is inside it. TalentSprint's older brochure for the same programme lists ₹4,00,000. Ask for the GST position in writing before paying.",
      },
      {
        heading: "Who it suits",
        text: "A graduate a year or more into work who wants XLRI's name and a selective admissions process (statement of purpose plus interview), and can give two evenings every weekend for a year.",
      },
    ],
    sourceUrl: "https://imarticus.org/postgraduate-certificate-in-business-analytics-xlri",
    sourceLabel: "XLRI PGCBA page (Imarticus)",
    extraSources: [
      { url: "https://static.talentsprint.com/ts_drupal/xlri-pgbca/xlri-pgcba-brochure.pdf", label: "Earlier brochure (TalentSprint)" },
    ],
    checkedOn: C,
  },
  {
    slug: "xlri-executive-development-programme-hr-analytics",
    name: "Executive Development Programme in HR Analytics",
    org: "XLRI Jamshedpur",
    summary:
      "XLRI's HR analytics programme, now in Batch 9: 8 to 9 months of Saturday-evening live classes plus six days on campus in two phases.",
    facts: [
      { label: "Institute", value: "XLRI Jamshedpur" },
      { label: "Fee", value: "₹2,00,000 + GST" },
      { label: "Duration", value: "8 to 9 months" },
      { label: "Format", value: "Hybrid: live online classes plus 6 days on campus in two phases (mandatory)" },
      { label: "Schedule", value: "Saturdays, 6:30 PM to 9:30 PM" },
      { label: "Next batch", value: "Batch 9 began 9 to 11 Oct 2026; applications closed" },
      { label: "Eligibility", value: "Graduate; 2+ years in HR, or 5+ years of total work for non-HR applicants" },
      { label: "Delivery partner", value: "Jaro Education" },
    ],
    facets: { institute: "xlri", focus: "hr", fee: "2-3-lakh", format: "hybrid", duration: "7-9-months" },
    sortValue: 200000,
    status: "closed",
    statusNote: "Batch 9 has started; watch for Batch 10.",
    sections: [
      {
        heading: "What it costs in full",
        text: "₹2,36,000 with 18% GST. Campus attendance is mandatory, so add travel to Jamshedpur twice.",
      },
      {
        heading: "Who it suits",
        text: "An HR professional who wants to work with people data, or a manager from another function with five years behind them. For product people, it is the route into HR tech roles.",
      },
    ],
    sourceUrl: "https://www.jaroeducation.com/executive-development-program-in-hr-analytics-xlri-jamshedpur",
    sourceLabel: "XLRI HR Analytics page (Jaro Education)",
    checkedOn: C,
  },
  {
    slug: "xlri-digital-hr-transformation-ai-hr-analytics",
    name: "EDP in Digital HR Transformation & AI-Driven HR Analytics",
    org: "XLRI Jamshedpur",
    summary:
      "A 10-month hybrid programme for HR people with four or more years of experience, on digital HR and AI-led people analytics.",
    facts: [
      { label: "Institute", value: "XLRI Jamshedpur" },
      { label: "Fee", value: "₹2,25,000 + GST, plus ₹3,000 + GST application fee" },
      { label: "Duration", value: "10 months" },
      { label: "Format", value: "Hybrid: live online lectures plus an on-campus immersion" },
      { label: "Schedule", value: "Three phases with field-work breaks of 4 and 3 weeks" },
      { label: "Next batch", value: "The page's instalment dates (Feb to Aug 2026) point to the 2026 batch" },
      { label: "Eligibility", value: "Graduate or 10+2+3 diploma with 4+ years of HR work" },
      { label: "Delivery partner", value: "Jaro Education (marketing partner)" },
    ],
    facets: { institute: "xlri", focus: ["hr", "ai-analytics"], fee: "2-3-lakh", format: "hybrid", duration: "10-12-months" },
    sortValue: 225000,
    status: "unclear",
    statusNote: "The page still shows the 2026 batch's payment dates; ask for the next intake.",
    sections: [
      {
        heading: "How the fee is paid",
        text: "₹42,000 + GST at registration, then three payments of ₹60,000 + GST. With 18% GST the programme fee is ₹2,65,500.",
      },
      {
        heading: "Who it suits",
        text: "A mid-level HR professional moving into HRBP, HR tech or analytics roles. The four-year HR floor makes the cohort experienced; newer HR staff fit the HR Analytics programme better.",
      },
    ],
    sourceUrl: "https://www.xlrijamshedpur.jaroeducation.com/executive-development-programme-digital-hr-transformation-ai-driven-hr-analytics/",
    sourceLabel: "XLRI programme page (Jaro Education)",
    checkedOn: C,
  },
];

export const executiveProgrammes: Directory = {
  slug: "executive-programmes",
  shortTitle: "Executive programmes",
  h1: "Executive programmes for working professionals: IIM, ISB, IIT and XLRI compared",
  metaTitle: "IIM, ISB, IIT & XLRI Executive Programmes 2026-27: Fees, Duration, Format",
  metaDescription:
    "Fees, duration, format, schedule and eligibility for 18 IIM, ISB, IIT and XLRI certificate programmes in product management, AI, analytics and HR, each checked on the institute's own page.",
  keywords: [
    "IIM product management course fees",
    "executive programme in product management",
    "IIM certificate courses for working professionals",
    "ISB product management course fees",
    "IIT product management course",
    "XLRI executive programme fees",
    "IIM online courses for working professionals",
    "IIM AI course for managers",
    "business analytics executive programme IIM",
    "HR analytics course XLRI",
  ],
  intro: [
    "Every IIM, ISB, IIT and XLRI certificate programme for working professionals that we could check in product management, AI, analytics and HR, in one table. Each row gives the fee the way the institute quotes it, how long it runs, whether you have to travel, when classes happen and who can apply.",
    "Most comparison pages on this topic are written by companies that sell one of the courses. This one sells none of them. Every figure links to the page it came from, with the date we checked it.",
  ],
  entryNoun: "programme",
  entryNounPlural: "programmes",
  columns: ["Fee", "Duration", "Format", "Next batch"],
  sortLabel: "Fee before GST",
  sortAscending: true,
  facets: [
    {
      key: "institute",
      label: "Institute",
      options: [
        { slug: "iim-ahmedabad", label: "IIM Ahmedabad", title: "IIM Ahmedabad executive programmes" },
        { slug: "iim-bangalore", label: "IIM Bangalore", title: "IIM Bangalore executive programmes", intro: "IIMB runs both the shortest course in this list (a three-day product programme on campus) and the most expensive (its hybrid analytics and AI programme, in its 17th batch)." },
        { slug: "iim-calcutta", label: "IIM Calcutta", title: "IIM Calcutta executive programmes", intro: "IIM Calcutta's long programmes share a pattern: Sunday-morning online classes, campus visits to Joka, a three-year work requirement and applications through TimesPro." },
        { slug: "iim-indore", label: "IIM Indore", title: "IIM Indore executive programmes" },
        { slug: "iim-kozhikode", label: "IIM Kozhikode", title: "IIM Kozhikode product management programmes", intro: "IIM Kozhikode runs two product programmes with very different entry bars: the Advanced programme with TimesPro asks for five years of work, while the Emeritus programme takes any graduate." },
        { slug: "iim-lucknow", label: "IIM Lucknow", title: "IIM Lucknow executive programmes" },
        { slug: "iim-trichy", label: "IIM Trichy", title: "IIM Trichy executive programmes" },
        { slug: "isb", label: "ISB", title: "ISB product management programmes", intro: "ISB Online sells two product certificates through Emeritus: a 16-week course for people with a year of work and a 28-week professional certificate with no work bar. Neither has a campus component." },
        { slug: "iit-delhi", label: "IIT Delhi", title: "IIT Delhi executive programmes" },
        { slug: "iit-kanpur", label: "IIT Kanpur", title: "IIT Kanpur executive programmes" },
        { slug: "iit-kharagpur", label: "IIT Kharagpur", title: "IIT Kharagpur executive programmes" },
        { slug: "xlri", label: "XLRI Jamshedpur", title: "XLRI executive programmes: fees, duration and format", intro: "XLRI's open executive programmes right now lean towards HR and analytics. Its earlier Advanced Product Management programme with Eruditus last ran in 2022 and has no current batch, so it is not listed." },
      ],
    },
    {
      key: "focus",
      label: "Subject",
      options: [
        { slug: "product-management", label: "Product management", title: "Product management courses from IIMs, ISB and IITs", intro: "Twelve product management certificates from IIMs, ISB and IITs. Fees run from ₹90,000 for IIMB's three-day course to ₹2,97,500 for IIM Calcutta's nine-month programme, before GST." },
        { slug: "ai-analytics", label: "AI and analytics", title: "AI and business analytics programmes from IIMs, ISB, IITs and XLRI", intro: "Programmes that teach AI strategy, AI product building or business analytics, from short online courses to IIMB's ₹8.65 lakh hybrid programme." },
        { slug: "hr", label: "HR and people analytics", title: "HR analytics and digital HR programmes", intro: "Executive programmes for HR professionals moving into analytics, digital HR and HR technology." },
      ],
    },
    {
      key: "fee",
      label: "Fee before GST",
      options: [
        { slug: "under-1-lakh", label: "Under ₹1 lakh", title: "IIM and IIT programmes under ₹1 lakh" },
        { slug: "1-2-lakh", label: "₹1 to 2 lakh", title: "Executive programmes from ₹1 to 2 lakh", intro: "The busiest band. Most online and hybrid product certificates from IIMs, ISB and IITs sit here before GST; with 18% GST added they land between about ₹1.77 lakh and ₹2.36 lakh." },
        { slug: "2-3-lakh", label: "₹2 to 3 lakh", title: "Executive programmes from ₹2 to 3 lakh", intro: "Longer hybrid programmes with campus time, from IIM Lucknow, IIM Indore, IIM Calcutta, ISB and XLRI." },
        { slug: "3-lakh-plus", label: "₹3 lakh and above", title: "Executive programmes above ₹3 lakh", intro: "The deep end: year-long analytics programmes and IIMA's AI programme, mostly with a three-year work requirement." },
      ],
    },
    {
      key: "format",
      label: "Format",
      options: [
        { slug: "online", label: "Online only", title: "Online executive programmes with no campus visit", intro: "Programmes you can finish without travelling. Some offer an optional campus day for a fee." },
        { slug: "hybrid", label: "Online plus campus", title: "Hybrid executive programmes with campus immersion", intro: "Live online classes with compulsory days on campus. Budget for travel and leave on top of the fee." },
        { slug: "on-campus", label: "On campus", title: "On-campus executive programmes" },
      ],
    },
    {
      key: "duration",
      label: "Duration",
      options: [
        { slug: "under-3-months", label: "Under 3 months", title: "Short executive programmes under 3 months" },
        { slug: "4-6-months", label: "4 to 6 months", title: "Executive programmes of 4 to 6 months" },
        { slug: "7-9-months", label: "7 to 9 months", title: "Executive programmes of 7 to 9 months" },
        { slug: "10-12-months", label: "10 to 12 months", title: "Executive programmes of 10 to 12 months" },
      ],
    },
  ],
  entries,
  methodology: [
    "We read each programme's own page, or the page of the delivery partner the institute names (Emeritus, TimesPro, Jaro, Imarticus, HCL GUVI, Masai), on 30 December 2026. Where a page contradicted itself, we say so on the programme's page.",
    "Fees are quoted as the institute quotes them. Most add 18% GST on top; where we show a figure with GST, it is our calculation unless the page prints it. Fee bands use the fee before GST.",
    "Programmes with no current or recent batch (such as XLRI's Advanced Product Management, last run in 2022) are left out. Spot something out of date? Write to us and we will fix it.",
  ],
  faqs: [
    {
      question: "Which is the cheapest IIM product management course?",
      answer:
        "IIM Bangalore's three-day open programme at ₹90,000 + GST (non-residential). For a longer course, IIM Kozhikode's Advanced programme is ₹1,95,000 + GST and IIM Kozhikode's Emeritus programme is ₹1,99,900 + GST. IIT Kanpur's EICTA programme is cheaper still at ₹1,50,000 + GST, but it is an IIT course.",
    },
    {
      question: "Do I need work experience for an IIM certificate programme?",
      answer:
        "It depends on the programme. IIM Kozhikode's Emeritus programme, IIM Trichy's and ISB's 28-week certificate take any graduate. IIM Lucknow and ISB's 16-week course ask for a year, IIM Indore two, IIM Calcutta and IIM Ahmedabad three, and IIM Kozhikode's Advanced programme five.",
    },
    {
      question: "Do these certificates make me an IIM alumnus?",
      answer:
        "Usually not. Most certificate programmes give a certificate of completion or participation; some IIMs grant executive alumni status for longer programmes. Ask the institute directly, in writing, before you rely on it.",
    },
    {
      question: "Is GST charged on top of the fee?",
      answer:
        "Yes, for almost every programme here. Most pages quote the fee plus 18% GST. IIM Indore and IIT Kharagpur print totals that already include tax; we note that on their rows.",
    },
    {
      question: "Online or hybrid: which is better?",
      answer:
        "Hybrid programmes add compulsory campus days, which build a stronger cohort but cost travel and leave. Online programmes are easier to fit around a job. If the network matters as much as the content, pick hybrid.",
    },
  ],
  updatedAt: C,
  related: ["pm-courses", "certifications"],
  schemaType: "Course",
  entryTitle: (e) => `${e.org} ${e.name}: Fee, Duration, Eligibility`,
  faqFor: (e) => {
    const f = (l: string) => e.facts.find((x) => x.label === l)?.value;
    const out = [] as { question: string; answer: string }[];
    if (f("Fee")) out.push({ question: `What is the fee for ${e.org}'s ${e.name}?`, answer: `${f("Fee")}, as listed on the programme page on 30 Dec 2026.` });
    if (f("Duration")) out.push({ question: `How long is ${e.org}'s ${e.name}?`, answer: `${f("Duration")}. Classes: ${f("Schedule") ?? "see the programme page"}.` });
    if (f("Eligibility")) out.push({ question: `Who can apply to ${e.org}'s ${e.name}?`, answer: f("Eligibility")! });
    if (f("Format")) out.push({ question: `Is ${e.org}'s ${e.name} online?`, answer: f("Format")! });
    return out;
  },
  disclaimer:
    "NorthStar is independent and is not paid by any institute or delivery partner listed here. Fees and dates change between batches; confirm on the institute's page before you pay.",
};
