// Shared shape for the NorthStar directories (executive programmes, PM tools,
// HR software, APM programmes, certifications, MBA stipends, SaaS pricing).
// Every entry carries the page it was checked against and the date it was
// checked, so a reader can see how fresh each figure is.

export interface DirFact {
  label: string;
  value: string;
}

export interface DirSection {
  heading: string;
  text: string; // plain text; blank lines split paragraphs
}

export interface DirFaq {
  question: string;
  answer: string;
}

export interface DirEntry {
  slug: string;
  name: string; // e.g. "Certificate Programme in Product Management"
  org: string; // institute, company or vendor, e.g. "IIM Indore"
  summary: string; // one or two sentences, shown in lists and meta
  facts: DirFact[]; // the facts table; labels should match the directory's columns
  facets: Record<string, string | string[]>; // facet key -> option slug(s)
  sortValue?: number; // used to order lists (fee in INR, stipend, price)
  sections?: DirSection[];
  faqs?: DirFaq[];
  sourceUrl: string;
  sourceLabel: string;
  extraSources?: { url: string; label: string }[];
  checkedOn: string; // ISO date the facts were checked against the source
  status?: "open" | "closed" | "unclear"; // admissions or availability
  statusNote?: string;
}

export interface DirFacetOption {
  slug: string;
  label: string; // "IIM Bangalore", "Under ₹1 lakh"
  title?: string; // H1 for the filter page; defaults to `${label} ${directory.entryNounPlural}`
  intro?: string; // a short paragraph that makes the filter page useful on its own
}

export interface DirFacet {
  key: string; // URL segment, e.g. "institute"
  label: string; // "Institute"
  options: DirFacetOption[];
}

export interface Directory {
  slug: string; // URL segment under /directories
  shortTitle: string; // nav label, e.g. "Executive programmes"
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string[]; // paragraphs under the H1
  entryNoun: string; // "programme"
  entryNounPlural: string; // "programmes"
  columns: string[]; // fact labels shown as table columns on list pages
  sortLabel?: string; // what sortValue means, e.g. "Fee before GST"
  sortAscending?: boolean;
  facets: DirFacet[];
  entries: DirEntry[];
  methodology: string[];
  faqs: DirFaq[];
  updatedAt: string; // ISO date
  schemaType: "Course" | "SoftwareApplication" | "Occupation" | "Thing";
  disclaimer?: string;
  related?: string[]; // slugs of directories to link from this one
  // Questions built from an entry's facts, added to its hand-written FAQs.
  faqFor?: (e: DirEntry) => DirFaq[];
  // Page title for an entry; a generic one is used when absent.
  entryTitle?: (e: DirEntry) => string;
}
