// Hand-built visuals for case-study pages: an optional photo and a set of
// infographic panels (key numbers, a timeline, a before/after of the move).
//
// Every number and date here is lifted from the case study's own text, so the
// infographic restates the page rather than adding claims it does not make.
// Cases whose text already carries its own exhibits (Physics Wallah, for
// one) are left out so the page does not show the same figures twice.
// Rendered as plain HTML/CSS inside the statically generated page — no
// per-request work, no image generation.
//
// Photos are openly licensed files on Wikimedia Commons, credited with author
// and licence on the page as the licence requires. A case with no suitable
// openly licensed photo simply has none; we never copy a press photo.

export type CaseStat = { value: string; label: string };
export type CaseMilestone = { when: string; what: string };
export type CaseShift = { beforeLabel: string; before: string; afterLabel: string; after: string };
export type CasePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type CaseVisual = {
  stats?: CaseStat[];
  timeline?: CaseMilestone[];
  shift?: CaseShift;
  photo?: CasePhoto;
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const caseVisuals: Record<string, CaseVisual> = {
  "airbnb-programmatic-seo": {
    stats: [
      { value: "Millions", label: "unique landing pages by 2014" },
      { value: "24-48h", label: "to crawl and rank a new page by 2015" },
      { value: "2-3x", label: "higher conversion on long-tail queries" },
      { value: "100M+", label: "organic visitors a year by 2018-19" },
    ],
    timeline: [
      { when: "2011", what: "Paid search loses to hotel ad budgets" },
      { when: "Build", what: "Templated /s/{city}/{neighborhood} pages" },
      { when: "2014", what: "Several million unique pages live" },
      { when: "2015", what: "Organic becomes the largest acquisition channel" },
      { when: "2019-22", what: "Holds up through BERT and helpful-content updates" },
    ],
    shift: {
      beforeLabel: "Fight for",
      before: "“hotels in new york”, where chains outbid everyone",
      afterLabel: "Own instead",
      after: "“lofts in brooklyn williamsburg” and millions of long-tail queries",
    },
  },

  "amazon-working-backwards": {
    stats: [
      { value: "6 pages", label: "narrative memo in place of slides" },
      { value: "20-30 min", label: "of silent reading to open every review" },
      { value: "4", label: "flagship products born as press releases" },
    ],
    timeline: [
      { when: "2004", what: "Press-release-first process formalized" },
      { when: "2005", what: "Prime: two-day shipping for a flat fee" },
      { when: "2006", what: "AWS: rent computing on demand" },
      { when: "2007", what: "Kindle: any book in 60 seconds" },
      { when: "2014", what: "Alexa: a voice assistant for the home" },
    ],
    shift: {
      beforeLabel: "Usual order",
      before: "Spec → build → launch → find out if customers care",
      afterLabel: "Working Backwards",
      after: "Press release + FAQ → test the value on paper → then build",
    },
  },

  "allbirds-sustainable-d2c-footwear": {
    stats: [
      { value: "1", label: "product at launch: the Wool Runner" },
      { value: "17.5 µm", label: "superfine merino wool upper" },
      { value: "$1.7B", label: "private valuation" },
      { value: "$4B", label: "market cap at the Nov 2021 IPO" },
    ],
    timeline: [
      { when: "2016", what: "Wool Runner launches, first batch sells out" },
      { when: "2016-19", what: "Becomes the Silicon Valley uniform" },
      { when: "2021", what: "Nasdaq IPO at a $4B market cap" },
      { when: "After", what: "Apparel sprawl and rising ad costs bite" },
    ],
    shift: {
      beforeLabel: "Category norm",
      before: "Neon synthetics, big logos, built for courts and tracks",
      afterLabel: "Allbirds",
      after: "No logo, merino wool, sugarcane foam, machine washable",
    },
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Allbirds_wool_runners_in_grey.jpg/960px-Allbirds_wool_runners_in_grey.jpg",
      alt: "A pair of grey Allbirds Wool Runners",
      width: 960,
      height: 960,
      author: "Nicki Dugan Pogue",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      sourceUrl: commons("Allbirds_wool_runners_in_grey.jpg"),
    },
  },

  "adobe-creative-cloud-subscription-shift": {
    stats: [
      { value: "15%", label: "of revenue from subscriptions, FY2012" },
      { value: "28%", label: "of revenue from subscriptions, FY2013" },
      { value: "1M+", label: "paid subscriptions by end of FY2013" },
    ],
    timeline: [
      { when: "2000s", what: "Boxed Creative Suite sold every couple of years" },
      { when: "May 2013", what: "CS6 declared the last boxed version" },
      { when: "FY2013", what: "Total revenue dips as payments spread out" },
      { when: "After", what: "Creative Cloud becomes Adobe's core" },
    ],
    shift: {
      beforeLabel: "Before",
      before: "Large one-time licence, upgrades skipped, revenue swings with releases",
      afterLabel: "After",
      after: "Monthly subscription, continuous updates, predictable recurring revenue",
    },
  },

  "dropbox-referral-loop": {
    stats: [
      { value: "$300", label: "ad cost per customer on a $99/yr product" },
      { value: "+60%", label: "signups from referrals" },
      { value: "100K → 4M", label: "users in 15 months" },
      { value: "700M+", label: "registered users after the 2018 IPO" },
    ],
    shift: {
      beforeLabel: "Paid search",
      before: "$300 to acquire a customer worth $99 a year",
      afterLabel: "Referral loop",
      after: "500MB free for both sides, up to 16GB, built into onboarding",
    },
    timeline: [
      { when: "2008", what: "Paid acquisition proves unsustainable" },
      { when: "Launch", what: "Two-sided storage referral in the Getting Started checklist" },
      { when: "+15 months", what: "4 million users with no paid ads" },
      { when: "2018", what: "IPO" },
    ],
  },

  "figure-03-humanoid-robots": {
    stats: [
      { value: "~11 months", label: "Figure 02 pilot at BMW" },
      { value: "30,000+", label: "vehicles produced during the pilot" },
      { value: "1", label: "narrow job: sorting and sequencing parts" },
    ],
    timeline: [
      { when: "Rung 1", what: "One narrow task in a controlled factory" },
      { when: "Rung 2", what: "Revenue and real-world data fund the next task" },
      { when: "Rung 3", what: "Add harder tasks one at a time" },
      { when: "Goal", what: "A more general robot, built on paid work" },
    ],
    shift: {
      beforeLabel: "The sci-fi trap",
      before: "A do-everything home robot in a chaotic environment",
      afterLabel: "The smart move",
      after: "One repeatable job in a structured, predictable factory",
    },
  },

  "instagram-burbn-pivot": {
    stats: [
      { value: "3", label: "things at launch: shoot, filter, share" },
      { value: "25,000", label: "users on day one" },
      { value: "1M", label: "users within two months" },
      { value: "$1B", label: "Facebook acquisition, 13 people, 2012" },
    ],
    timeline: [
      { when: "Burbn", what: "Check-ins, plans, points and photos; $500K raised" },
      { when: "Data", what: "Photo uploads far outpace every other feature" },
      { when: "6 Oct 2010", what: "Instagram launches with three actions" },
      { when: "2012", what: "Acquired by Facebook for $1B" },
    ],
    shift: {
      beforeLabel: "Burbn",
      before: "A feature-rich check-in app in a crowded market",
      afterLabel: "Instagram",
      after: "Photo, filter, share: everything else deleted",
    },
  },

  "microsoft-cloud-turnaround": {
    stats: [
      { value: "$300B", label: "market cap when Nadella took over" },
      { value: "$3T+", label: "market cap by 2024" },
      { value: "$26.2B", label: "LinkedIn acquisition" },
      { value: "$7.5B", label: "GitHub acquisition" },
    ],
    timeline: [
      { when: "Feb 2014", what: "Satya Nadella becomes CEO" },
      { when: "Culture", what: "Stack ranking ends; “learn-it-all” replaces “know-it-all”" },
      { when: "Strategy", what: "Azure becomes the primary growth engine" },
      { when: "Deals", what: "LinkedIn, GitHub and Nuance acquired" },
      { when: "2024", what: "Most valuable company in the world" },
    ],
    shift: {
      beforeLabel: "Old identity",
      before: "“A Windows company”: every bet judged by whether it helps Windows",
      afterLabel: "New mission",
      after: "“Empower every person and organization on the planet to achieve more”",
    },
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Satya_Nadella_%28cropped%29.jpg",
      alt: "Satya Nadella on his first day as Microsoft CEO, 4 February 2014",
      width: 606,
      height: 717,
      author: "Brian Smale",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: commons("Satya_Nadella_(cropped).jpg"),
    },
  },

  "tiktok-musically-licensing-2017": {
    stats: [
      { value: "60M", label: "US teens on Musical.ly" },
      { value: "~$1B", label: "acquisition price, Nov 2017" },
      { value: "Aug 2018", label: "users merged into TikTok" },
    ],
    timeline: [
      { when: "2017", what: "ByteDance strong at home, stuck abroad" },
      { when: "Nov 2017", what: "Buys Musical.ly for roughly $1B" },
      { when: "Aug 2018", what: "Merges it into TikTok with the For You feed" },
      { when: "After", what: "Rivals answer with Reels and Shorts" },
    ],
    shift: {
      beforeLabel: "Musical.ly",
      before: "Chronological, follow-based feed; growth stalled",
      afterLabel: "TikTok",
      after: "Interest-graph “For You” feed; reach no longer depends on followers",
    },
  },

  "delhivery-data-driven-logistics": {
    stats: [
      { value: "15% → <3%", label: "delivery failure rate with AddFix" },
      { value: "70%+", label: "of shoppers insisted on cash on delivery" },
      { value: "30,000/hr", label: "packages sorted per line, 99.9% accuracy" },
      { value: "2B+", label: "parcels across 18,000+ PIN codes" },
    ],
    timeline: [
      { when: "2011", what: "Founded for residential e-commerce delivery" },
      { when: "AddFix", what: "Machine-learning geocoding of landmark addresses" },
      { when: "COD", what: "Cash reconciled and remitted in 24-48 hours" },
      { when: "Scale", what: "Automated mega-gateways in Gurugram, Bengaluru, Bhiwandi" },
      { when: "2022", what: "Lists on the Indian stock exchanges" },
    ],
    shift: {
      beforeLabel: "Legacy couriers",
      before: "Built for B2B office deliveries, 9-to-5, structured addresses",
      afterLabel: "Delhivery",
      after: "Built for homes, landmark addresses and cash on delivery",
    },
  },

  "nintendo-blue-ocean-wii": {
    stats: [
      { value: "101M", label: "Wii consoles sold" },
      { value: "$249", label: "launch price" },
      { value: "$599", label: "PlayStation 3 launch price" },
      { value: "5", label: "games in the bundled Wii Sports" },
    ],
    timeline: [
      { when: "Post-GameCube", what: "Nintendo financially precarious" },
      { when: "2006", what: "Wii launches with the motion controller" },
      { when: "Generation", what: "Outsells PS3 and Xbox 360" },
      { when: "2017", what: "Same playbook again with the Switch" },
    ],
    shift: {
      beforeLabel: "The spec war",
      before: "More power and graphics for dedicated gamers",
      afterLabel: "The blue ocean",
      after: "A remote anyone can swing, for people who had never played",
    },
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Wii-console.jpg/960px-Wii-console.jpg",
      alt: "The Nintendo Wii console with a Wii Remote",
      width: 960,
      height: 960,
      author: "Evan-Amos",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl: commons("Wii-console.jpg"),
    },
  },
};

export function getCaseVisual(slug: string): CaseVisual | null {
  return caseVisuals[slug] ?? null;
}
