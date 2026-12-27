// ⚠️  AUTO-GENERATED — DO NOT EDIT BY HAND.
// Source of truth is content/. Run `npx tsx scripts/sync-content.ts`
// to regenerate after editing markdown files.

export interface PrepFAQ {
  question: string;
  answer: string;
}

export interface PrepStep {
  // case = case study id, answer = answer slug, compare = comparison slug
  kind: "case" | "answer" | "compare";
  ref: string;
  // One line on why this piece is on the path for this company.
  why: string;
}

export interface PrepSource {
  label: string;
  url: string;
}

export interface InterviewPrep {
  slug: string;
  company: string;
  region: "Global" | "India";
  title: string;
  eyebrow: string;
  // 40-60 words: the loop in one paragraph. Shown first, quotable alone.
  summary: string;
  bodyHtml: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  accentColor: string;
  roles: string[];
  // Human-readable count, e.g. "5 to 7".
  rounds: string;
  // The three or four things the loop leans on hardest.
  focus: string[];
  studyPath: PrepStep[];
  sources: PrepSource[];
  updatedAt: string;
  publishedAt?: string;
  faqs?: PrepFAQ[];
}

export const interviewPreps: InterviewPrep[] = [
  {
    slug: "google-pm-interview",
    company: "Google",
    region: "Global",
    title: "Google PM Interview: Process, Rounds, Questions and a Study Path",
    eyebrow: "Google product manager and APM interview guide",
    summary: "Google's PM loop runs a recruiter screen, a hiring manager screen built around a product case, then three to five interviews of about 45 minutes covering product vision, product analysis, strategy, execution and Googleyness and leadership. A hiring committee, not the interviewers, makes the final call and sets your level.",
    bodyHtml: "<h2>How the Google PM interview process works</h2>\n<p>Google hires product managers through a structured loop where each interview is labelled with the competencies it should test. That labelling matters: it tells you what the interviewer will write up, even if their question looks like it belongs to a different category.</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Hiring assessment (some candidates)</td>\n<td>Timed</td>\n<td>Work-style statements and situational judgment scenarios at application</td>\n</tr>\n<tr>\n<td>Recruiter screen</td>\n<td>About 30 min</td>\n<td>Background, motivation, level fit, sometimes a light product question</td>\n</tr>\n<tr>\n<td>Hiring manager screen</td>\n<td>About 45 min</td>\n<td>A product case, usually product vision plus problem space, sometimes estimation or strategy</td>\n</tr>\n<tr>\n<td>Onsite or virtual loop</td>\n<td>3 to 5 interviews, about 45 min each</td>\n<td>Each labelled with competencies; any case type can appear</td>\n</tr>\n<tr>\n<td>Team matching and hiring committee</td>\n<td>Weeks</td>\n<td>A manager backs your packet, then a committee decides hire and level</td>\n</tr>\n</tbody></table>\n<p>The process detail above comes from public prep guides rather than from Google itself, so treat round counts as typical, not fixed. Teams in AI organisations such as Gemini and DeepMind are reported to add prototyping or AI system design rounds.</p>\n<h2>The competencies Google grades</h2>\n<p><strong>Product vision.</strong> Going from a user need to a long-term direction. Questions like &quot;Design a new feature for Google Maps&quot; or &quot;Design a product for Google that doesn&#39;t exist yet&quot; sit here.</p>\n<p><strong>Problem space understanding.</strong> Framing competing constraints before jumping to features. This is often blended into the vision question, and it is where most candidates lose marks by skipping straight to solutions.</p>\n<p><strong>Product analysis.</strong> Estimation, metric selection and root-cause diagnosis. &quot;Estimate the number of queries per day on Google Maps&quot; and &quot;Watch time on YouTube dropped. How would you diagnose it?&quot; are typical.</p>\n<p><strong>Strategic insights.</strong> Market, competitive and business strategy. &quot;Should Google compete with StubHub by selling event tickets?&quot; or &quot;You&#39;re the CPO of Zoom facing heavy competition. What would you do?&quot;</p>\n<p><strong>Execute with judgment.</strong> Prioritisation, trade-offs, launch and sunset decisions.</p>\n<p><strong>Googleyness and leadership.</strong> Conflict, failure, influence and cross-functional work, told through your own stories.</p>\n<p><strong>Technical depth.</strong> Rarely a coding round for PMs, but a hiring manager may ask how the product in your case actually works.</p>\n<h2>Google PM interview questions to practise</h2>\n<ul>\n<li>Design a new feature for Google Maps.</li>\n<li>How would you price YouTube Premium?</li>\n<li>Estimate the number of queries per day on Google Maps.</li>\n<li>Watch time on YouTube dropped. Diagnose it and design an A/B test for your fix.</li>\n<li>Should Google compete with StubHub in event ticketing?</li>\n<li>What is your favourite Google product, and how would you improve it?</li>\n<li>Tell me about a time you influenced a team you did not manage.</li>\n</ul>\n<p>These are drawn from public guides and candidate reports. Use them to practise the shape of an answer, not to memorise one.</p>\n<h2>What a strong Google answer looks like</h2>\n<p>Google interviewers reward visible structure, but they penalise recited frameworks. A strong product vision answer picks one user segment and explains why, names two or three real problems, proposes genuinely different solutions, chooses one with a reason, and ends with how you would measure it and what would prove you wrong.</p>\n<p>On estimation, say your assumptions out loud and round aggressively. The interviewer is grading the decomposition, not the final number. On strategy, anchor in Google&#39;s actual assets: distribution through Search, Android and Chrome, its data, and its AI models. An answer that ignores what Google already owns usually reads as generic.</p>\n<h2>Product areas worth knowing</h2>\n<p>Search and the shift to AI answers, Maps, YouTube and YouTube Premium, Android and Play, Workspace (Gmail, Docs, Meet), Cloud, and Gemini. You do not need all of them in depth, but you should have an informed opinion about the one closest to the team you are interviewing with.</p>\n<h2>A two-week Google prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path below and write one paragraph per case on what you would have done differently.</p>\n<p><strong>Days 4 to 7.</strong> Do one product vision and one estimation question daily, out loud, timed at 35 minutes.</p>\n<p><strong>Days 8 to 10.</strong> Strategy and metrics. Pick three Google products and define a north star metric and two guardrails for each.</p>\n<p><strong>Days 11 to 14.</strong> Write out four Googleyness stories in detail, then run two full mock loops with a peer.</p>\n",
    metaTitle: "Google PM Interview Questions, Rounds and Prep Path (2026)",
    metaDescription: "The Google product manager interview process round by round: product sense, estimation, metrics, strategy and Googleyness questions with real examples, plus a free study path for Google PM and APM candidates.",
    keywords: [
      "Google PM interview",
      "Google product manager interview",
      "Google PM interview questions",
      "Google APM interview",
      "Google associate product manager",
      "Google product sense interview",
      "Googleyness interview questions",
      "Google hiring committee",
      "Google PM interview process",
      "Google PM estimation questions",
      "Google product manager interview India"
    ],
    accentColor: "#4285F4",
    roles: [
      "APM",
      "PM",
      "Senior PM",
      "Group PM"
    ],
    rounds: "5 to 7",
    focus: [
      "Product sense",
      "Estimation and metrics",
      "Strategy",
      "Googleyness"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-26",
        why: "Google Maps turned data collection into a moat. Strategy questions at Google often probe exactly this: where the durable advantage in a product sits."
      },
      {
        kind: "case",
        ref: "cs-32",
        why: "The Gmail Inbox redesign is a ready-made product vision answer. Practise saying what you would have kept, what you would have cut and how you would have measured it."
      },
      {
        kind: "case",
        ref: "cs-google-reader-sunset-2013",
        why: "Sunsetting a loved product is a classic execution prompt. Reader gives you a real case to reason about launch and sunset decisions."
      },
      {
        kind: "case",
        ref: "cs-38",
        why: "Glass is the go-to example of a product ahead of its users. Useful when an interviewer asks about a Google product you think failed and why."
      },
      {
        kind: "case",
        ref: "cs-google-gemini-agent-2026",
        why: "Gemini and AI agents now show up across Google loops. Know how Google is positioning its agent work before you walk in."
      },
      {
        kind: "compare",
        ref: "perplexity-vs-google",
        why: "Expect a strategy question on how Search responds to AI answer engines. This head-to-head gives you both sides."
      },
      {
        kind: "answer",
        ref: "what-is-a-north-star-metric",
        why: "Product analysis rounds ask you to pick a success metric. Have a crisp way to choose one and defend it."
      },
      {
        kind: "answer",
        ref: "what-is-a-guardrail-metric",
        why: "The follow-up to any metric answer is what you would watch so the win does not hurt something else."
      },
      {
        kind: "answer",
        ref: "what-is-ab-testing",
        why: "Google interviewers often ask you to design the experiment that would prove your fix worked."
      },
      {
        kind: "answer",
        ref: "what-is-tam-sam-som",
        why: "Estimation and market-sizing questions are common in screens. This gives you a clean top-down structure."
      }
    ],
    sources: [
      {
        label: "Aced (formerly Exponent): Google product manager interview guide",
        url: "https://www.aced.io/guides/google-product-manager-interview"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "How many rounds are in the Google PM interview?",
        answer: "Usually five to seven conversations: a recruiter screen of about 30 minutes, a hiring manager screen of about 45 minutes with a product case, then an onsite or virtual loop of three to five interviews of about 45 minutes each. Google can add a follow-up interview when it needs more signal on one competency."
      },
      {
        question: "What is the Google hiring committee?",
        answer: "After your loop, a hiring manager has to back your packet, and then a committee reviews the interview feedback and decides whether to hire you and at what level. Your level can change at this stage, which is why every round matters even if one felt strong."
      },
      {
        question: "What is Googleyness in a PM interview?",
        answer: "It is the behavioural part of the loop. Interviewers look at how you handle conflict, failure and ambiguity, how you influence people you do not manage, and how you work across functions. Prepare three or four detailed stories rather than general claims about yourself."
      },
      {
        question: "Does the Google APM interview differ from the PM interview?",
        answer: "APM candidates face the same case types with less weight on years of ownership, and some report a take-home assignment and presentation. The bar for structured product thinking and estimation stays high because APMs are hired for potential."
      },
      {
        question: "How long does the Google PM hiring process take?",
        answer: "Public guides put it at roughly six to ten weeks from recruiter contact to a decision, and team matching can add one to two months on top of that."
      }
    ],
  },
  {
    slug: "meta-pm-interview",
    company: "Meta",
    region: "Global",
    title: "Meta PM Interview: Product Sense, Analytical Thinking and Leadership Rounds",
    eyebrow: "Meta product manager and RPM interview guide",
    summary: "Meta's PM interview tests three things, and says so publicly: product sense, analytical thinking and leadership and drive. Expect a recruiter screen, two phone screens of about 45 minutes on product sense and analytical thinking, then a final loop that repeats both and adds leadership and drive. Some loops now add an AI product sense round with live prototyping.",
    bodyHtml: "<h2>How the Meta PM interview process works</h2>\n<p>Meta is unusually open about what it tests. Its careers team runs public sessions on the product sense and analytical thinking interviews, with live mock interviews by Meta PMs, and names leadership and drive as the third interview type.</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter screen</td>\n<td>About 30 min</td>\n<td>Background, level fit, motivation</td>\n</tr>\n<tr>\n<td>Phone screens</td>\n<td>2 x about 45 min, often back to back</td>\n<td>Product sense and analytical thinking</td>\n</tr>\n<tr>\n<td>Final loop</td>\n<td>3 or more interviews</td>\n<td>Product sense, analytical thinking, leadership and drive</td>\n</tr>\n<tr>\n<td>AI product sense (some loops)</td>\n<td>About 60 min</td>\n<td>Product case plus live prototyping with an AI tool</td>\n</tr>\n<tr>\n<td>Team matching</td>\n<td>After the loop</td>\n<td>Conversations with hiring teams</td>\n</tr>\n</tbody></table>\n<p>The round names are confirmed by Meta. Timings and the AI round come from public prep guides.</p>\n<h2>Product sense at Meta</h2>\n<p>You get an open design prompt and are graded on whether you pick a sensible user, find a real problem and design a detailed, intentional MVP. Meta wants to see how the product fits its ecosystem, so answers that ignore Facebook, Instagram, WhatsApp and Messenger tend to score lower.</p>\n<p>Typical prompts:</p>\n<ul>\n<li>Design a Meta product for the World Cup.</li>\n<li>Design a podcasts product for Facebook.</li>\n<li>Design a rideshare product for senior citizens.</li>\n</ul>\n<h2>Analytical thinking at Meta</h2>\n<p>This is the metrics round, formerly called product execution. You set goals, choose a north star, name guardrails and diagnose changes. The classic shape is a metric that moved and a request to explain it.</p>\n<ul>\n<li>How would you measure success for Facebook Events?</li>\n<li>You&#39;re a PM for Facebook. Friend requests are down 10 percent. What would you do?</li>\n</ul>\n<p>A strong diagnosis segments before it speculates: platform, geography, new versus existing users, a logging change versus a behaviour change, and seasonality.</p>\n<h2>Leadership and drive</h2>\n<p>Meta grades ownership, resourcefulness, growth, conflict resolution and influence. Prepare stories where you drove an outcome without authority, where something failed and you owned it, and where you changed your mind because of data.</p>\n<ul>\n<li>Describe a time when your project failed.</li>\n<li>Tell me about a difficult decision you made.</li>\n</ul>\n<h2>What wins at Meta</h2>\n<p>Speed and clarity. Meta interviews run tight on time, so get to a segment and a problem within the first few minutes. In analytical thinking, always pair a success metric with a guardrail, because optimising engagement at the cost of user wellbeing or creator supply is exactly the trade-off Meta interviewers probe.</p>\n<h2>Product areas worth knowing</h2>\n<p>Facebook (Feed, Groups, Events, Marketplace), Instagram (Reels, Stories, Threads), WhatsApp and WhatsApp Business, Messenger, Meta AI, and Reality Labs (Quest and smart glasses). Pick the area closest to your target team and go deep.</p>\n<h2>A two-week Meta prep plan</h2>\n<p><strong>Days 1 to 4.</strong> Read the study path and write a north star and two guardrails for five Meta products.</p>\n<p><strong>Days 5 to 9.</strong> One product sense and one analytical thinking question daily, out loud, 35 minutes each.</p>\n<p><strong>Days 10 to 12.</strong> Write five leadership and drive stories and pressure-test them with a friend who keeps asking why.</p>\n<p><strong>Days 13 to 14.</strong> Two full mock loops.</p>\n",
    metaTitle: "Meta PM Interview Questions and Prep Path: Product Sense, Analytical Thinking (2026)",
    metaDescription: "How the Meta (Facebook) product manager interview works: product sense, analytical thinking and leadership and drive rounds, real example questions, RPM notes and a free study path.",
    keywords: [
      "Meta PM interview",
      "Meta product manager interview",
      "Facebook PM interview",
      "Meta product sense interview",
      "Meta analytical thinking interview",
      "Meta leadership and drive interview",
      "Meta RPM interview",
      "Meta rotational product manager",
      "Facebook product manager interview questions",
      "Meta PM interview questions",
      "Meta execution interview"
    ],
    accentColor: "#0866FF",
    roles: [
      "RPM",
      "PM",
      "Senior PM",
      "Group PM"
    ],
    rounds: "5 to 7",
    focus: [
      "Product sense",
      "Analytical thinking",
      "Leadership and drive",
      "Metrics"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-instagram-stories-2016",
        why: "Stories is the most cited Meta product decision. Be ready to argue whether copying Snapchat was the right call and how you would have measured it."
      },
      {
        kind: "case",
        ref: "cs-meta-threads-23",
        why: "Threads used Instagram's graph to launch. A strong example for product sense questions about cold start and distribution."
      },
      {
        kind: "case",
        ref: "cs-fb-mobile-12",
        why: "The 2012 mobile bet shows Meta reorganising around a platform shift. Useful for strategy and leadership conversations."
      },
      {
        kind: "case",
        ref: "cs-42",
        why: "Facebook Home is a clean failure case. Interviewers like candidates who can explain why a well-funded launch missed."
      },
      {
        kind: "case",
        ref: "cs-meta-vr-21",
        why: "Reality Labs is Meta's biggest open bet. Have a view on it if you interview anywhere near hardware or the metaverse."
      },
      {
        kind: "compare",
        ref: "tiktok-vs-instagram",
        why: "Reels versus TikTok is a likely backdrop for product sense and goal-setting questions."
      },
      {
        kind: "answer",
        ref: "what-is-a-north-star-metric",
        why: "Analytical thinking asks you to set a goal and defend a north star. Practise picking one for Groups, Events and Marketplace."
      },
      {
        kind: "answer",
        ref: "what-is-a-guardrail-metric",
        why: "Meta explicitly looks for guardrail metrics in analytical thinking answers."
      },
      {
        kind: "answer",
        ref: "dau-mau-ratio-explained",
        why: "Engagement ratios come up constantly. Know what DAU/MAU hides as well as what it shows."
      },
      {
        kind: "answer",
        ref: "what-is-network-effects",
        why: "Most Meta products are network products. Your trade-off reasoning should account for both sides of every interaction."
      }
    ],
    sources: [
      {
        label: "Meta Careers: Product Management Interview Q&A",
        url: "https://www.metacareers.com/blog/product-management-interview-qa-hack-the-initial-interview/"
      },
      {
        label: "Aced (formerly Exponent): Meta product manager interview guide",
        url: "https://www.aced.io/guides/meta-product-manager-interview"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What are the three Meta PM interview types?",
        answer: "Product sense, analytical thinking and leadership and drive. Meta's own careers team runs public sessions on the first two with mock interviews. Analytical thinking used to be called product execution, so older guides may use that name."
      },
      {
        question: "What does Meta look for in a product sense interview?",
        answer: "A clear user segment, a real problem, an intentional and detailed MVP, differentiation from competitors and fit with Meta's wider ecosystem. Interviewers also watch how you adapt when they change a constraint mid-answer."
      },
      {
        question: "What is the analytical thinking interview at Meta?",
        answer: "It tests product rationale, goal setting, a defensible north star metric, guardrail metrics, trade-off reasoning and diagnosing metric changes. A typical prompt is that friend requests are down 10 percent and you need to work out why."
      },
      {
        question: "Is there an AI round in Meta PM interviews?",
        answer: "Some loops now include an AI product sense round of about an hour: a product case followed by live prototyping with an AI tool. Ask your recruiter whether your loop includes it."
      },
      {
        question: "What is Meta's RPM programme?",
        answer: "The Rotational Product Manager programme is Meta's entry-level PM track at level L3. Candidates face the same interview types, with more weight on product thinking and analytical skill than on years of experience."
      }
    ],
  },
  {
    slug: "amazon-pm-interview",
    company: "Amazon",
    region: "Global",
    title: "Amazon PM Interview: Leadership Principles, Writing Exercise and Loop Guide",
    eyebrow: "Amazon product manager interview guide",
    summary: "Amazon's own interview prep page lays out the PM process: an hour-long phone screen with a senior leader, a writing assessment due two days before the loop, then five interviews of 55 minutes each with members of the product management community. Behavioural questions tied to the Leadership Principles run through every round, and Amazon says it will not ask brain teasers.",
    bodyHtml: "<h2>How the Amazon PM interview process works</h2>\n<p>Amazon is one of the few big tech companies that publishes its PM interview process in detail. Everything in this table comes from Amazon&#39;s own product manager interview prep page.</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Application</td>\n<td></td>\n<td>Meet the basic qualifications for the role</td>\n</tr>\n<tr>\n<td>Phone screen</td>\n<td>60 min</td>\n<td>With a senior leader; some teams add a second screen</td>\n</tr>\n<tr>\n<td>Writing assessment</td>\n<td>Due 2 days before the loop</td>\n<td>Sent by your recruiter</td>\n</tr>\n<tr>\n<td>Interview loop</td>\n<td>5 interviews, 55 min each</td>\n<td>Members of the product management community</td>\n</tr>\n<tr>\n<td>Outcome</td>\n<td>Within 5 business days</td>\n<td>Communicated by your recruiter</td>\n</tr>\n</tbody></table>\n<p>Amazon lists the topics as product management, stakeholder management, the writing exercise and behavioural questions mapped to the Leadership Principles.</p>\n<h2>The Leadership Principles are the interview</h2>\n<p>At most companies behavioural questions are one round. At Amazon they are in every round. Each interviewer is assigned principles to probe and typically asks two or three behavioural questions about successes, challenges and how you handled them.</p>\n<p>The principles PMs get asked about most often in public reports are Customer Obsession, Ownership, Invent and Simplify, Dive Deep, Bias for Action, Have Backbone; Disagree and Commit, and Deliver Results. Build at least two stories per principle and make sure each one has a number in it.</p>\n<h2>What Amazon says it looks for in PMs</h2>\n<p>Amazon&#39;s prep page describes its PMs as knowledgeable, data-driven, results-driven, user-centric and adaptable. Its tips are specific:</p>\n<ul>\n<li>Recall concrete details from your most memorable past work.</li>\n<li>Include metrics or data wherever you can.</li>\n<li>Prepare examples of taking risks, succeeding, failing and growing.</li>\n<li>Structure answers with STAR.</li>\n</ul>\n<h2>Amazon PM interview questions to practise</h2>\n<p>Amazon does not publish example questions. These practice prompts are ours, written to match the principles Amazon says it assesses:</p>\n<ul>\n<li>Tell me about a time you went against what a customer asked for because it was not what they needed. (Customer Obsession)</li>\n<li>Tell me about a decision you made with incomplete data. (Bias for Action)</li>\n<li>Tell me about a time you disagreed with your manager and what happened. (Have Backbone)</li>\n<li>Walk me through a product you launched end to end and the metric it moved. (Deliver Results)</li>\n<li>How would you improve the Amazon returns experience?</li>\n</ul>\n<h2>The writing exercise</h2>\n<p>Amazon replaced slide decks with narrative documents years ago, and the writing assessment checks that you can think in prose. Write short sentences, lead with the customer problem, quantify claims and cut adjectives. Reading the <a href=\"/case-study/amazon-working-backwards\">Working Backwards case</a> and practising one PR/FAQ before your loop is the best preparation we know of.</p>\n<h2>Product areas worth knowing</h2>\n<p>Retail and the marketplace, Prime, Alexa and devices, AWS, Amazon Ads, and in India, Amazon Pay and quick commerce. PM-Technical roles add system design depth, so expect to discuss architecture trade-offs.</p>\n<h2>A two-week Amazon prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Write one PR/FAQ for a product you would launch at Amazon.</p>\n<p><strong>Days 4 to 9.</strong> Build a story bank: two stories for each of the eight principles above, each in STAR form with a metric.</p>\n<p><strong>Days 10 to 12.</strong> Two product questions daily, anchored on the customer first.</p>\n<p><strong>Days 13 to 14.</strong> Mock loop with five different interviewers, each probing different principles.</p>\n",
    metaTitle: "Amazon PM Interview Questions, Leadership Principles and Loop (2026)",
    metaDescription: "The Amazon product manager interview process from Amazon's own prep page: phone screen, writing assessment, five-round loop, Leadership Principles questions, STAR answers and a free study path.",
    keywords: [
      "Amazon PM interview",
      "Amazon product manager interview",
      "Amazon PM interview questions",
      "Amazon Leadership Principles interview",
      "Amazon bar raiser",
      "Amazon PM writing exercise",
      "Amazon PM-T interview",
      "Amazon working backwards interview",
      "Amazon STAR method",
      "Amazon product manager interview India",
      "Amazon PM loop"
    ],
    accentColor: "#FF9900",
    roles: [
      "PM",
      "PM-Technical",
      "Senior PM",
      "Principal PM"
    ],
    rounds: "6 to 7",
    focus: [
      "Leadership Principles",
      "Writing",
      "Customer obsession",
      "Data-driven decisions"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-21",
        why: "Working Backwards is how Amazon builds products. Interviewers expect you to know the press release and FAQ method and use its logic in your answers."
      },
      {
        kind: "answer",
        ref: "what-is-a-pr-faq",
        why: "The PR/FAQ is the document behind Working Backwards. It is also the best practice for Amazon's writing assessment."
      },
      {
        kind: "case",
        ref: "cs-amazon-prime-2005",
        why: "Prime is customer obsession with a cost attached. Good material for Think Big and Customer Obsession stories."
      },
      {
        kind: "case",
        ref: "cs-amazon-fire-phone-2014",
        why: "The Fire Phone shows what happens when a launch loses the customer. Expect to be asked what you would have done differently."
      },
      {
        kind: "case",
        ref: "cs-aws-cloud-26",
        why: "AWS began as an internal capability sold outward. A strong anchor for strategy questions and Invent and Simplify."
      },
      {
        kind: "answer",
        ref: "what-is-a-data-flywheel",
        why: "The Amazon flywheel is shorthand for how the company thinks about compounding advantage."
      },
      {
        kind: "answer",
        ref: "what-is-a-prd",
        why: "Amazon PMs write constantly. Knowing what separates a good product doc from a long one helps in the writing exercise."
      },
      {
        kind: "compare",
        ref: "shopify-vs-amazon",
        why: "A useful lens on Amazon's marketplace strategy versus a merchant-first platform."
      },
      {
        kind: "compare",
        ref: "nykaa-vs-amazon",
        why: "For India-based Amazon roles, this shows how a vertical specialist competes with the everything store."
      }
    ],
    sources: [
      {
        label: "Amazon: Product Manager interview prep (official)",
        url: "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What are the stages of the Amazon PM interview?",
        answer: "Per Amazon's own prep page: an application, a 60-minute phone screen with a senior leader (some teams add a second), a writing assessment sent by your recruiter and due two days before the loop, and a loop of five 55-minute interviews. Amazon says you hear the outcome within five business days."
      },
      {
        question: "How do Amazon Leadership Principles show up in PM interviews?",
        answer: "Every interviewer asks behavioural questions tied to specific Leadership Principles, usually two or three each. Amazon assesses what you did, how you did it and why you made the decisions you made, on the view that past behaviour predicts future success."
      },
      {
        question: "What is the Amazon PM writing assessment?",
        answer: "A written exercise your recruiter sends before the loop. Amazon runs on written documents rather than slides, so clear, specific, data-backed writing is part of what gets assessed."
      },
      {
        question: "Should I use the STAR method at Amazon?",
        answer: "Yes. Amazon's own guidance tells candidates to structure answers as situation, task, action and result, and to include metrics wherever possible because Amazon is a data-driven company."
      },
      {
        question: "Does Amazon ask brain teasers or guesstimates in PM interviews?",
        answer: "Amazon's prep page says it will not ask brain teasers. Product and stakeholder management questions do appear alongside the behavioural ones."
      }
    ],
  },
  {
    slug: "microsoft-pm-interview",
    company: "Microsoft",
    region: "Global",
    title: "Microsoft PM Interview: Rounds, the As-Appropriate Interview and Questions",
    eyebrow: "Microsoft product manager interview guide",
    summary: "Microsoft's PM process usually runs a recruiter screen, a hiring manager or technical screen, then a loop of four to six interviews of 45 to 60 minutes covering technical depth, product sense, execution and behaviour. A final As-Appropriate interview with a senior leader goes to some candidates and carries real weight. Growth mindset comes up throughout.",
    bodyHtml: "<h2>How the Microsoft PM interview process works</h2>\n<p>Microsoft loops vary more by team than most big tech companies, so treat this as the common shape rather than a fixed script. Details come from public prep guides.</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter screen</td>\n<td>About 30 min</td>\n<td>Background and why Microsoft</td>\n</tr>\n<tr>\n<td>Second screen</td>\n<td>30 to 45 min</td>\n<td>Hiring manager or technical screen, sometimes light coding</td>\n</tr>\n<tr>\n<td>Loop</td>\n<td>4 to 6 interviews, 45 to 60 min each</td>\n<td>Technical, product sense, execution, behavioural</td>\n</tr>\n<tr>\n<td>As-Appropriate (some candidates)</td>\n<td>One interview</td>\n<td>Senior leader, significant influence on the decision</td>\n</tr>\n</tbody></table>\n<h2>The rounds</h2>\n<p><strong>Technical.</strong> Usually with an engineer. Can you reason through domain problems and hold your own in an engineering discussion? &quot;How does the internet work?&quot; is a common opener.</p>\n<p><strong>Product sense.</strong> With a senior PM. User empathy, product reasoning and weighing improvements against risk. &quot;Design a search engine for kids&quot; or &quot;How would you improve LinkedIn&#39;s Jobs product?&quot;</p>\n<p><strong>Execution.</strong> Goal setting, prioritisation, trade-offs, success measurement. &quot;How would you prioritise if 100 customers ask for different features?&quot;</p>\n<p><strong>Behavioural.</strong> Collaboration, influence and growth mindset, though behavioural questions appear in every round.</p>\n<p><strong>Prototyping (some AI teams).</strong> Senior candidates in AI organisations report building a prototype with an LLM tool during the interview.</p>\n<h2>What Microsoft weighs</h2>\n<p>Technical fluency matters more at Microsoft than at most consumer companies, because PMs work closely with engineering on complex platforms. Interviewers also look for accessibility and inclusion thinking, which is worth raising unprompted in design answers. On behaviour, use &quot;we&quot; when the work was shared and be specific about what you personally did.</p>\n<h2>Microsoft PM interview questions to practise</h2>\n<ul>\n<li>What happens when you type a URL into a browser?</li>\n<li>Design Uber for blind people.</li>\n<li>Design a search engine for kids.</li>\n<li>How would you improve LinkedIn&#39;s Jobs product?</li>\n<li>How will you prioritise if you have 100 customers asking for different features?</li>\n<li>Describe a time you influenced people outside your team to reach an outcome.</li>\n<li>Share a moment at work you are proud of.</li>\n</ul>\n<h2>Product areas worth knowing</h2>\n<p>Azure and the AI platform, Microsoft 365 and Copilot, Teams, Windows, GitHub, LinkedIn, Xbox, and in India, the large product teams at the India Development Center in Hyderabad and Bengaluru.</p>\n<h2>A two-week Microsoft prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path, then use Copilot inside Word, Excel and Teams and note three things you would change.</p>\n<p><strong>Days 4 to 7.</strong> Technical refresh: how the web works, APIs, latency, databases, basic system design vocabulary.</p>\n<p><strong>Days 8 to 11.</strong> Daily product sense and execution questions, out loud.</p>\n<p><strong>Days 12 to 14.</strong> Behavioural stories framed around learning and collaboration, then a full mock loop.</p>\n",
    metaTitle: "Microsoft PM Interview Questions, Rounds and AA Interview (2026)",
    metaDescription: "The Microsoft product manager interview process: screens, the four to six round loop, the As-Appropriate interview, growth mindset, technical PM questions, real examples and a free study path.",
    keywords: [
      "Microsoft PM interview",
      "Microsoft product manager interview",
      "Microsoft PM interview questions",
      "Microsoft As Appropriate interview",
      "Microsoft AA interview",
      "Microsoft product manager interview process",
      "Microsoft technical PM interview",
      "Microsoft PM interview India",
      "Microsoft IDC product manager",
      "Microsoft growth mindset interview"
    ],
    accentColor: "#00A4EF",
    roles: [
      "PM",
      "Senior PM",
      "Principal PM",
      "Group PM"
    ],
    rounds: "6 to 8",
    focus: [
      "Technical fluency",
      "Product sense",
      "Execution",
      "Growth mindset"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-22",
        why: "The cloud turnaround is Microsoft's defining modern strategy story and the culture shift behind growth mindset."
      },
      {
        kind: "case",
        ref: "cs-41",
        why: "Zune shows Microsoft arriving late with a good product. Use it to talk about timing and ecosystem in strategy rounds."
      },
      {
        kind: "case",
        ref: "cs-nokia-wp-11",
        why: "The Nokia and Windows Phone bet is a lesson in platform risk that interviewers still bring up."
      },
      {
        kind: "compare",
        ref: "ipod-vs-zune",
        why: "A head-to-head on why the better-specced product lost."
      },
      {
        kind: "compare",
        ref: "zoom-vs-slack",
        why: "Teams competes with both. Knowing where each one wins sharpens any Teams product sense answer."
      },
      {
        kind: "answer",
        ref: "ai-copilot-vs-ai-agent",
        why: "Copilot is central to Microsoft's product story. Be precise about what a copilot is and is not."
      },
      {
        kind: "answer",
        ref: "bottom-up-vs-top-down-sales",
        why: "Microsoft sells to enterprises top down while many rivals grow bottom up. This shapes how features get prioritised."
      },
      {
        kind: "answer",
        ref: "what-is-a-technical-product-manager",
        why: "Microsoft PM roles lean technical. This explains what that means in practice."
      },
      {
        kind: "answer",
        ref: "what-is-platform-risk",
        why: "Useful when discussing developers, Azure and the AI platform layer."
      }
    ],
    sources: [
      {
        label: "Prepfully: Microsoft product manager interview guide",
        url: "https://prepfully.com/interview-guides/microsoft-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "How many rounds is the Microsoft PM interview?",
        answer: "Public guides describe a 30-minute recruiter screen, a 30 to 45 minute hiring manager or technical screen, then a loop of four to six interviews of 45 to 60 minutes each, usually over Teams. Formats vary by team."
      },
      {
        question: "What is the As-Appropriate interview at Microsoft?",
        answer: "A final interview with a senior leader such as a director, VP or PM manager. Not every candidate gets one, and it is informally seen as a sign the loop went well. The interviewer has significant influence on the decision and often probes areas earlier interviewers flagged."
      },
      {
        question: "Do Microsoft PM interviews include coding?",
        answer: "Some technical screens include simple coding or computer science questions, such as converting Excel column names into numbers or explaining what happens when you type a URL into a browser. Most rounds focus on technical reasoning rather than writing code."
      },
      {
        question: "What does growth mindset mean in a Microsoft interview?",
        answer: "Interviewers look for evidence that you learn from mistakes, seek feedback and change your approach. Candidates who frame achievements as team efforts and talk openly about what they got wrong tend to land better than those who sound individualistic."
      }
    ],
  },
  {
    slug: "apple-pm-interview",
    company: "Apple",
    region: "Global",
    title: "Apple PM Interview: Team-Built Loops, Product Judgment and Questions",
    eyebrow: "Apple product manager interview guide",
    summary: "Apple has no single PM loop. Each hiring team builds its own: typically a recruiter screen, a hiring manager screen, sometimes one or two team screens, then three to six interviews covering product sense, technical partnership, cross-functional leadership and behaviour. Some loops add a short presentation. The hiring manager usually makes the final call, with no standing committee.",
    bodyHtml: "<h2>How the Apple PM interview process works</h2>\n<p>Apple is secretive about products and fairly opaque about hiring, so treat everything here as reported rather than official. The common shape from public guides:</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter screen</td>\n<td>20 to 30 min</td>\n<td>Background, level, loop structure</td>\n</tr>\n<tr>\n<td>Hiring manager screen</td>\n<td>About 30 min</td>\n<td>Your background and launched products, sometimes a short case</td>\n</tr>\n<tr>\n<td>Team screens (optional)</td>\n<td>1 to 2</td>\n<td>Technical or execution screens on some teams</td>\n</tr>\n<tr>\n<td>Onsite</td>\n<td>Usually 3 to 6 rounds</td>\n<td>Mix chosen by the team</td>\n</tr>\n<tr>\n<td>Decision</td>\n<td></td>\n<td>Hiring manager decides after a panel write-up</td>\n</tr>\n</tbody></table>\n<p>Most rounds are one to one, with interviewers from the hiring team and partner teams such as engineering, design and sometimes manufacturing.</p>\n<h2>Round types you may see</h2>\n<ul>\n<li>Product sense and design</li>\n<li>Technical and engineering partnership</li>\n<li>Product marketing (on some loops, especially Worldwide Product Marketing)</li>\n<li>Cross-functional leadership (mainly senior loops)</li>\n<li>Behavioural</li>\n<li>A short case study or presentation</li>\n</ul>\n<h2>What Apple looks for</h2>\n<p>Apple PMs are expected to hold a point of view and defend it. Hedged answers that list five options without choosing one tend to land badly. Privacy is not a feature at Apple, it is a design constraint, so build it into your answers without being asked. And because PMs often work on a need-to-know basis, interviewers value people who are steady, discreet and likely to stay.</p>\n<h2>Apple PM interview questions to practise</h2>\n<ul>\n<li>Walk me through your background and a product you have launched.</li>\n<li>What is your favourite Apple product, and how would you improve it?</li>\n<li>Why shouldn&#39;t Apple Health just become an AI doctor?</li>\n<li>How would you brief a journalist who thinks Apple is behind on AI?</li>\n<li>How would you position a product that is technically better but harder to explain?</li>\n<li>Tell me about a time you disagreed with your manager.</li>\n<li>How do you know the right time to escalate?</li>\n</ul>\n<h2>Product areas worth knowing</h2>\n<p>iPhone, Mac, iPad, Watch and Health, Vision Pro, services (Music, TV, iCloud, App Store, Apple Pay), and Apple Intelligence and Siri. For product marketing roles, study how Apple launches: the keynote narrative, the naming, and what it chooses not to say.</p>\n<h2>A two-week Apple prep plan</h2>\n<p><strong>Days 1 to 4.</strong> Read the study path. For the product your team owns, write one page on what you would change and what you would protect.</p>\n<p><strong>Days 5 to 9.</strong> Daily product sense questions with a privacy constraint added to each.</p>\n<p><strong>Days 10 to 12.</strong> Build a three-slide presentation on a product you launched and cut it to ten minutes.</p>\n<p><strong>Days 13 to 14.</strong> Behavioural stories with an emphasis on disagreement, escalation and learning.</p>\n",
    metaTitle: "Apple PM Interview Questions, Process and Prep Path (2026)",
    metaDescription: "How the Apple product manager interview works: team-built loops, product sense and technical rounds, product marketing roles, the short presentation, real example questions and a free study path.",
    keywords: [
      "Apple PM interview",
      "Apple product manager interview",
      "Apple PM interview questions",
      "Apple product manager interview process",
      "Apple product marketing manager interview",
      "Apple AI product manager interview",
      "Apple PM interview tips",
      "Apple hiring manager interview",
      "Apple product sense interview"
    ],
    accentColor: "#555555",
    roles: [
      "PM",
      "Senior PM",
      "Product Marketing",
      "AI PM"
    ],
    rounds: "5 to 9",
    focus: [
      "Product judgment",
      "Technical partnership",
      "Privacy",
      "Craft and detail"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-1",
        why: "The iPhone launch is the reference point for how Apple thinks about integrated products. Expect it in some form."
      },
      {
        kind: "case",
        ref: "cs-apple-iphone-cannibal-2005",
        why: "Apple chose to cannibalise the iPod. A sharp example for questions about long-term product judgment."
      },
      {
        kind: "case",
        ref: "cs-31",
        why: "The iPod scroll wheel is a pure craft story. Useful when an interviewer asks what great product detail looks like."
      },
      {
        kind: "case",
        ref: "cs-apple-maps-2012",
        why: "Maps is Apple's most public miss. Interviewers like candidates who can talk about failure at Apple honestly."
      },
      {
        kind: "case",
        ref: "cs-siri-llm-26",
        why: "Apple opening Siri to outside models is live context for any AI or Siri-adjacent role."
      },
      {
        kind: "compare",
        ref: "apple-maps-vs-google-maps",
        why: "A head-to-head on data, launch quality and recovery."
      },
      {
        kind: "compare",
        ref: "spotify-vs-apple-music",
        why: "Services are a growing share of Apple. This helps for services or product marketing loops."
      },
      {
        kind: "answer",
        ref: "what-is-product-positioning",
        why: "Product marketing PMs at Apple are asked how to position products. Know the basics cold."
      },
      {
        kind: "answer",
        ref: "what-is-the-innovators-dilemma",
        why: "The iPod and iPhone story is the textbook counter-example. Be ready to use it."
      }
    ],
    sources: [
      {
        label: "Prepfully: Apple product manager interview guide",
        url: "https://prepfully.com/interview-guides/apple-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "Why is the Apple PM interview different from other big tech companies?",
        answer: "Each team designs its own loop, so no two are identical, and there is usually no team-matching step afterwards. You interview for a specific team from the start, which means genuine interest in that product matters more than general enthusiasm for Apple."
      },
      {
        question: "Who makes the hiring decision at Apple?",
        answer: "Interviewers rate you from strong no hire to strong hire and the panel writes a feedback document, but the hiring manager makes the final call. Public guides say most loops have no standing hiring committee."
      },
      {
        question: "Does Apple ask PM candidates to present?",
        answer: "Some loops include a take-home presentation of 10 to 15 minutes using no more than three slides. Practise saying more with less, which is very much the Apple style."
      },
      {
        question: "What does Apple value in PM candidates?",
        answer: "A clear point of view on product decisions, enough technical fluency to partner with engineering, privacy built into designs from the start, humility in behavioural answers, and evidence that you would stay and grow on the team for years."
      }
    ],
  },
  {
    slug: "uber-pm-interview",
    company: "Uber",
    region: "Global",
    title: "Uber PM Interview: Business Phone Screen, Jam Session and Onsite Guide",
    eyebrow: "Uber product manager interview guide",
    summary: "Uber's PM process starts with a recruiter chat, then a Business Phone Screen with a hiring manager that decides whether you advance. Next comes a Jam Session (a live brainstorm, or a take-home and presentation for group PMs) and an onsite of three to five interviews scored on Product Insight and Vision, Impact and Execution, Leadership and Scope, and Technical Depth.",
    bodyHtml: "<h2>How the Uber PM interview process works</h2>\n<p>Details come from public prep guides and candidate reports.</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Talent Acquisition chat</td>\n<td>20 to 30 min</td>\n<td>Recruiter screen, sometimes a light product question</td>\n</tr>\n<tr>\n<td>Business Phone Screen</td>\n<td>45 to 60 min</td>\n<td>Hiring manager or leader; decides whether you advance</td>\n</tr>\n<tr>\n<td>Jam Session</td>\n<td>Varies</td>\n<td>Live brainstorm, or take-home plus presentation for group PMs</td>\n</tr>\n<tr>\n<td>Onsite</td>\n<td>3 to 5 interviews, 45 min each</td>\n<td>Scored against four competencies</td>\n</tr>\n<tr>\n<td>Debrief</td>\n<td></td>\n<td>Panel reviews against competencies and Uber&#39;s values</td>\n</tr>\n</tbody></table>\n<h2>The four competencies</h2>\n<p><strong>Product Insight and Vision.</strong> Product sense cases and questions about products you have built. &quot;How would you decide what Uber charges for a cancellation?&quot;</p>\n<p><strong>Impact and Execution.</strong> Metrics, experiment design and diagnosing changes, often with a data scientist. &quot;Trip completion rate dropped 8 percent in Seattle last week. How would you diagnose it?&quot;</p>\n<p><strong>Leadership and Scope.</strong> Influence, cross-team work and setbacks, usually with a senior leader. &quot;How do you raise the product bar across PMs you do not manage?&quot;</p>\n<p><strong>Technical Depth.</strong> System design with an engineer or a deep dive on a project you shipped.</p>\n<h2>Marketplace thinking is the hidden test</h2>\n<p>Almost every Uber question has at least two sides. A change that helps riders can hurt drivers, and a change that helps eaters can squeeze merchants. Strong candidates name every side in the first minute and say who pays for each trade-off. Experiment questions at Uber also come with a catch: riders and drivers share a pool, so a test on one group can leak into the control. Mentioning switchback or geo-based tests shows you have thought about it.</p>\n<h2>Uber PM interview questions to practise</h2>\n<ul>\n<li>What product are you most excited to work on at Uber?</li>\n<li>How would you improve the driver experience in a way that also increases retention?</li>\n<li>How would you improve Uber for large events with over 10,000 people?</li>\n<li>How would you decide what Uber charges for a cancellation?</li>\n<li>How would you measure driver satisfaction without a survey?</li>\n<li>Trip completion rate dropped 8 percent in Seattle last week. Diagnose it.</li>\n<li>A restaurant runs out of an item after accepting an order on Uber Eats. Which systems need to be alerted?</li>\n</ul>\n<h2>Product areas worth knowing</h2>\n<p>Rides (pricing, matching, safety), Uber Eats and grocery, Uber for Business, Freight, advertising, and in India, autos and two-wheelers alongside cars.</p>\n<h2>A two-week Uber prep plan</h2>\n<p><strong>Days 1 to 4.</strong> Read the study path and map the three sides of Uber Eats with one metric each.</p>\n<p><strong>Days 5 to 9.</strong> Daily metric diagnosis and marketplace design questions.</p>\n<p><strong>Days 10 to 12.</strong> One systems walkthrough per day: matching, ETA, payments, notifications.</p>\n<p><strong>Days 13 to 14.</strong> Leadership stories and a mock Jam Session with a friend.</p>\n",
    metaTitle: "Uber PM Interview Questions, Jam Session and Rounds (2026)",
    metaDescription: "The Uber product manager interview process: TA chat, Business Phone Screen, Jam Session, onsite competencies, marketplace and metrics questions with real examples, plus a free study path.",
    keywords: [
      "Uber PM interview",
      "Uber product manager interview",
      "Uber PM interview questions",
      "Uber Jam Session interview",
      "Uber business phone screen",
      "Uber product manager interview India",
      "Uber Eats product manager interview",
      "Uber PM interview process",
      "marketplace product manager interview"
    ],
    accentColor: "#000000",
    roles: [
      "PM",
      "Senior PM",
      "Group PM"
    ],
    rounds: "5 to 7",
    focus: [
      "Marketplace thinking",
      "Metrics and experiments",
      "Technical depth",
      "Leadership"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-uber-2011-843",
        why: "How Uber solved cold start city by city. Expect marketplace launch questions to circle back to this."
      },
      {
        kind: "case",
        ref: "cs-16",
        why: "Blitzscaling is the strategy story most interviewers know. Have a balanced view of what it cost."
      },
      {
        kind: "case",
        ref: "cs-80",
        why: "DoorDash won suburbs Uber Eats overlooked. Useful for delivery and competitive strategy questions."
      },
      {
        kind: "compare",
        ref: "uber-vs-ola",
        why: "Essential for any India-based Uber role."
      },
      {
        kind: "compare",
        ref: "uber-vs-doordash",
        why: "The Uber Eats versus DoorDash head-to-head for delivery roles."
      },
      {
        kind: "answer",
        ref: "what-is-a-two-sided-marketplace",
        why: "Every Uber answer has to account for riders and drivers, or eaters, merchants and couriers."
      },
      {
        kind: "answer",
        ref: "what-is-the-cold-start-problem",
        why: "Launch and new-market questions lean on this directly."
      },
      {
        kind: "answer",
        ref: "what-is-a-take-rate",
        why: "Pricing and cancellation-fee questions need a clear view of how Uber earns."
      },
      {
        kind: "answer",
        ref: "what-is-ab-testing",
        why: "Impact and Execution rounds ask you to design experiments, often with marketplace interference to handle."
      }
    ],
    sources: [
      {
        label: "Prepfully: Uber product manager interview guide",
        url: "https://prepfully.com/interview-guides/uber-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the Uber Business Phone Screen?",
        answer: "A 45 to 60 minute video interview with a hiring manager or another leader after the recruiter chat. Public guides describe it as the gatekeeper round that decides whether you go on to the Jam Session and onsite."
      },
      {
        question: "What is the Uber Jam Session?",
        answer: "A collaborative round. For PM and senior PM candidates it is usually a live brainstorm on a product problem, and for group PM candidates it is a take-home followed by a presentation. One reported prompt asked how to improve Uber for events with over 10,000 people."
      },
      {
        question: "What competencies does Uber score PMs on?",
        answer: "Product Insight and Vision, Impact and Execution, Leadership and Scope, and Technical Depth. Each interviewer assesses the competencies closest to their own discipline, and alignment with Uber's published values is assessed throughout."
      },
      {
        question: "Does Uber test technical depth for PMs?",
        answer: "Yes. Expect either a system design discussion with an engineer or a deep dive into a project you shipped. A reported prompt asks which systems need to be alerted when a restaurant runs out of an item after accepting an Uber Eats order."
      }
    ],
  },
  {
    slug: "atlassian-pm-interview",
    company: "Atlassian",
    region: "Global",
    title: "Atlassian PM Interview: Craft Panel, Values Interview and Questions",
    eyebrow: "Atlassian product manager interview guide",
    summary: "Atlassian publishes how it interviews PMs. After a hiring manager conversation comes a panel of three interviews covering its product management expectations, plus a separate values interview, often run by someone from another team, that tests fit with Atlassian's values rather than the role. Communication is assessed in every conversation, not in one round.",
    bodyHtml: "<h2>How the Atlassian PM interview process works</h2>\n<p>Atlassian is one of the most transparent companies about PM hiring. The structure below comes from its own careers pages.</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Hiring manager conversation</td>\n<td>Background, motivation, the role</td>\n</tr>\n<tr>\n<td>Panel of three interviews</td>\n<td>Covers Atlassian&#39;s product management expectations</td>\n</tr>\n<tr>\n<td>Values interview</td>\n<td>Separate session on Atlassian&#39;s values, often with someone from another team</td>\n</tr>\n<tr>\n<td>Debrief</td>\n<td>Interviewers give individual feedback, then align with the hiring manager</td>\n</tr>\n</tbody></table>\n<h2>What Atlassian grades</h2>\n<p><strong>Leading without authority.</strong> PMs align people who do not report to them. Atlassian calls this unity of effort.</p>\n<p><strong>Craft.</strong> Atlassian wants T-shaped PMs across three modes: the General Manager (business and strategy), the Artist (design and user experience) and the Scientist (data and experimentation). Know which one is your strength and say so.</p>\n<p><strong>Outcomes over output.</strong> In Atlassian&#39;s words, companies ship products all the time; the question is whether those products drove value. Every project story should end with what changed for customers or the business.</p>\n<p><strong>Communication.</strong> Assessed throughout, not in one round.</p>\n<h2>Tips straight from Atlassian</h2>\n<ul>\n<li>Describe results, not just timelines. Say how a project was received or what it moved year over year.</li>\n<li>Use &quot;we&quot; more than &quot;I&quot; when talking about shared work.</li>\n<li>Examples from outside work are fine if they are relevant.</li>\n<li>Balance context with time. Give enough background, then get to the point.</li>\n</ul>\n<h2>Atlassian PM interview questions to practise</h2>\n<p>Atlassian does not publish question lists. These practice prompts are ours, built on what Atlassian says it grades:</p>\n<ul>\n<li>Tell me about a time you got a team that did not report to you to commit to a goal.</li>\n<li>Pick a product you shipped. What outcome did it drive, and how do you know?</li>\n<li>How would you grow Confluence usage inside a company that already pays for Jira?</li>\n<li>A large customer wants a feature most of your users do not need. What do you do?</li>\n<li>Tell me about a time you were open about bad news early.</li>\n</ul>\n<h2>Product areas worth knowing</h2>\n<p>Jira (including Jira Service Management and Product Discovery), Confluence, Loom, Trello, Bitbucket, Atlassian Intelligence and Rovo, and the shift of enterprise customers from on-premise to cloud. Atlassian has a large engineering and product presence in Bengaluru.</p>\n<h2>A two-week Atlassian prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Use Jira and Confluence on a small project of your own.</p>\n<p><strong>Days 4 to 8.</strong> Write four outcome stories with a number at the end of each.</p>\n<p><strong>Days 9 to 11.</strong> B2B product sense: admins versus end users, free versus paid tiers, migration.</p>\n<p><strong>Days 12 to 14.</strong> Prepare for the values interview with stories about candour, teamwork and customer focus.</p>\n",
    metaTitle: "Atlassian PM Interview Questions, Values Round and Process (2026)",
    metaDescription: "The Atlassian product manager interview process from Atlassian's own careers pages: hiring manager chat, three-interview craft panel, the values interview, what PMs are graded on and a free study path.",
    keywords: [
      "Atlassian PM interview",
      "Atlassian product manager interview",
      "Atlassian values interview",
      "Atlassian PM interview questions",
      "Atlassian interview process",
      "Atlassian product manager interview Bangalore",
      "Atlassian craft interview",
      "Jira product manager interview",
      "B2B SaaS PM interview"
    ],
    accentColor: "#0052CC",
    roles: [
      "APM",
      "PM",
      "Senior PM",
      "Principal PM"
    ],
    rounds: "5 to 6",
    focus: [
      "Values",
      "Outcomes over output",
      "Leading without authority",
      "Communication"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-50",
        why: "Atlassian grew for years without a traditional sales team. It is the company's own origin story and interviewers know it well."
      },
      {
        kind: "compare",
        ref: "atlassian-vs-salesforce",
        why: "Product-led versus sales-led enterprise software, side by side."
      },
      {
        kind: "compare",
        ref: "linear-vs-jira",
        why: "Linear is the challenger Jira PMs think about most. Have an honest view of where each wins."
      },
      {
        kind: "case",
        ref: "cs-73",
        why: "Linear built a brand on speed and taste. Useful context for any Jira or developer-tools question."
      },
      {
        kind: "answer",
        ref: "what-is-product-led-growth",
        why: "Atlassian is a reference PLG company. Expect growth questions framed this way."
      },
      {
        kind: "answer",
        ref: "bottom-up-vs-top-down-sales",
        why: "Atlassian now sells to large enterprises too. This explains the tension between the two motions."
      },
      {
        kind: "answer",
        ref: "what-are-switching-costs",
        why: "Jira and Confluence are deeply embedded in teams. Know how switching costs shape strategy and pricing."
      },
      {
        kind: "answer",
        ref: "okrs-vs-kpis",
        why: "Atlassian asks PMs about outcomes, not output. This helps you talk about goals cleanly."
      }
    ],
    sources: [
      {
        label: "Atlassian Careers: Product managers (official)",
        url: "https://www.atlassian.com/company/careers/resources/career-growth/product-managers"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the Atlassian values interview?",
        answer: "A separate interview focused on Atlassian's core values rather than the role itself. Atlassian says it is often run by someone from another team. One value it cites is Open company, no bullshit, so expect questions about candour and transparency."
      },
      {
        question: "How many interviews are in the Atlassian PM panel?",
        answer: "Atlassian describes a panel of three interviews covering its expectations for product managers, after an initial conversation with the hiring manager. Interviewers give feedback separately and then meet the hiring manager to agree a recommendation."
      },
      {
        question: "What does Atlassian look for in product managers?",
        answer: "PMs who lead and inspire, seek product mastery, communicate well and deliver outcomes. Atlassian describes the craft as T-shaped across three areas it calls General Manager, Artist and Scientist, with a clear strength in one."
      },
      {
        question: "Do I need an engineering degree for an Atlassian PM role?",
        answer: "No. Atlassian says an engineering degree is not a deciding factor and that there are many paths into product management."
      }
    ],
  },
  {
    slug: "airbnb-pm-interview",
    company: "Airbnb",
    region: "Global",
    title: "Airbnb PM Interview: Case Study Presentation, Core Values and Questions",
    eyebrow: "Airbnb product manager interview guide",
    summary: "Airbnb's PM process runs a recruiter screen, a hiring manager screen with a product case and a peer PM screen. The onsite centres on a case study you receive about a week ahead and present to a panel of around five, followed by breakouts, plus five or six cross-functional interviews including core values rounds run by senior people outside your team.",
    bodyHtml: "<h2>How the Airbnb PM interview process works</h2>\n<p>From public prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter screen</td>\n<td>30 to 45 min</td>\n<td>Background, why Airbnb, a challenging project</td>\n</tr>\n<tr>\n<td>Hiring manager screen</td>\n<td>30 to 45 min</td>\n<td>Resume deep dive plus a product case</td>\n</tr>\n<tr>\n<td>Peer PM screen</td>\n<td>30 to 45 min</td>\n<td>Goal setting, tracking progress, driving outcomes</td>\n</tr>\n<tr>\n<td>Case study</td>\n<td>Brief about a week ahead</td>\n<td>Present to a panel of about five, then breakouts</td>\n</tr>\n<tr>\n<td>Cross-functional interviews</td>\n<td>5 to 6</td>\n<td>Core values, technical and analytical rounds</td>\n</tr>\n</tbody></table>\n<h2>The case study presentation</h2>\n<p>This is where Airbnb loops are won or lost. Treat it like a real product review: state the problem and who has it, show the evidence, propose a focused solution, name what you would not build, and define how you would measure success. Panelists will push on assumptions in the breakouts, so know which of yours is weakest and say it before they find it.</p>\n<h2>Core values rounds</h2>\n<p>Interviewers come from outside your team and are senior. They are checking how you behave, not what you know. Bring real stories about hospitality towards customers, working with a scrappy, entrepreneurial bias and handling ambiguity.</p>\n<h2>Airbnb PM interview questions to practise</h2>\n<ul>\n<li>Name three common problems guests have with their stays. How can Airbnb fix them?</li>\n<li>How would you improve the on-trip experience for guests?</li>\n<li>Which A/B tests would you run to increase booking rate?</li>\n<li>How do you measure the success of Airbnb Experiences?</li>\n<li>How would you gather user feedback to drive product improvements?</li>\n<li>Describe a time you managed conflicting priorities in a product team.</li>\n</ul>\n<h2>What wins at Airbnb</h2>\n<p>Design taste and empathy for both hosts and guests. Airbnb is a design-led company, so answers that think about the emotional side of travel (trust, safety, belonging) tend to stand out. Pair that with crisp experimentation thinking, because booking rate, search ranking and pricing are all tested heavily.</p>\n<h2>Product areas worth knowing</h2>\n<p>Search and ranking, pricing and fees, trust and safety, host tools, Experiences and Services, long stays, and payments.</p>\n<h2>A two-week Airbnb prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Book (or browse) a stay and note five frictions as a guest and five as a host.</p>\n<p><strong>Days 4 to 8.</strong> Practise one full case presentation on a past brief, with a timer.</p>\n<p><strong>Days 9 to 11.</strong> Experimentation and metrics drills on booking rate and host supply.</p>\n<p><strong>Days 12 to 14.</strong> Core values stories and a mock panel.</p>\n",
    metaTitle: "Airbnb PM Interview Questions, Case Study and Core Values (2026)",
    metaDescription: "The Airbnb product manager interview process: screens, the take-home case study presentation, core values interviews, marketplace and experimentation questions with examples, and a free study path.",
    keywords: [
      "Airbnb PM interview",
      "Airbnb product manager interview",
      "Airbnb PM interview questions",
      "Airbnb core values interview",
      "Airbnb case study interview",
      "Airbnb product manager interview process",
      "Airbnb PM presentation",
      "travel marketplace PM interview"
    ],
    accentColor: "#FF385C",
    roles: [
      "PM",
      "Senior PM",
      "Group PM"
    ],
    rounds: "8 to 10",
    focus: [
      "Case presentation",
      "Core values",
      "Marketplace",
      "Experimentation"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-3",
        why: "The cereal-box survival story shows Airbnb's founding scrappiness, which the core values rounds draw on."
      },
      {
        kind: "case",
        ref: "cs-71",
        why: "Programmatic SEO was one of Airbnb's biggest growth engines. A strong growth example to bring up."
      },
      {
        kind: "compare",
        ref: "airbnb-vs-booking",
        why: "The core competitive question for any Airbnb PM: unique stays versus hotel inventory."
      },
      {
        kind: "case",
        ref: "cs-72",
        why: "Booking.com's testing culture is the benchmark Airbnb is often compared with on experimentation."
      },
      {
        kind: "answer",
        ref: "what-is-a-two-sided-marketplace",
        why: "Hosts and guests both have to win. Make it the spine of every product answer."
      },
      {
        kind: "answer",
        ref: "what-is-ab-testing",
        why: "Airbnb candidates are asked which tests they would run to lift booking rate."
      },
      {
        kind: "answer",
        ref: "what-is-the-cold-start-problem",
        why: "New categories and new cities both start empty on one side."
      },
      {
        kind: "answer",
        ref: "what-is-programmatic-seo",
        why: "Background for any growth or acquisition question at Airbnb."
      }
    ],
    sources: [
      {
        label: "Prepfully: Airbnb product manager interview guide",
        url: "https://prepfully.com/interview-guides/airbnb-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the Airbnb PM case study?",
        answer: "Public guides describe a two to three page brief sent about a week before the onsite. You present to a panel of around five people in under an hour, then do 30 to 45 minute breakout sessions with individual panelists."
      },
      {
        question: "What are Airbnb's core values interviews?",
        answer: "Behavioural interviews run by senior people from outside your likely team, focused on fit with Airbnb's values. Prepare a concise background pitch and concrete personal and professional examples."
      },
      {
        question: "How many interviews does Airbnb run for PMs?",
        answer: "Three screens (recruiter, hiring manager, peer PM), then an onsite with the case study presentation and five or six cross-functional interviews. That makes it one of the longer PM loops."
      },
      {
        question: "What questions does Airbnb ask PM candidates?",
        answer: "Reported examples include naming three common problems guests have with their stays and how Airbnb could fix them, which A/B tests you would run to lift booking rate, and how you would measure the success of Airbnb Experiences."
      }
    ],
  },
  {
    slug: "stripe-pm-interview",
    company: "Stripe",
    region: "Global",
    title: "Stripe PM Interview: Product Critique, Technical Depth and Questions",
    eyebrow: "Stripe product manager interview guide",
    summary: "Stripe's PM process is reported as a recruiter screen, two product interviews of about 45 minutes (one scenario, one critique of an app you choose), then an onsite of four interviews covering technical and execution, estimation and analytics, product and design sense, and behaviour, plus a product concept presentation. Stripe hires PMs who are comfortable going deep on APIs.",
    bodyHtml: "<h2>How the Stripe PM interview process works</h2>\n<p>From public prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter screen</td>\n<td>About 30 min</td>\n<td>Motivation, communication, culture fit</td>\n</tr>\n<tr>\n<td>Product interviews</td>\n<td>2 x about 45 min</td>\n<td>A scenario, and a critique of an app you choose</td>\n</tr>\n<tr>\n<td>Onsite</td>\n<td>4 interviews</td>\n<td>Technical and execution, estimation and analytics, product and design, behavioural</td>\n</tr>\n<tr>\n<td>Concept presentation</td>\n<td>With prep time</td>\n<td>A product concept you present</td>\n</tr>\n<tr>\n<td>Lunch chat</td>\n<td>Informal</td>\n<td>With a current Stripe PM, less evaluative</td>\n</tr>\n</tbody></table>\n<h2>What Stripe tests</h2>\n<p><strong>Technical depth.</strong> Stripe&#39;s customers are developers, so PMs must understand how they think. Expect questions about API design, systems and trade-offs.</p>\n<p><strong>Product critique.</strong> Bring a product you use daily and know the business behind it.</p>\n<p><strong>Estimation and analytics.</strong> Structured sizing and metric reasoning.</p>\n<p><strong>Behavioural.</strong> Ownership, comfort with ambiguity and hypothesis-driven work.</p>\n<h2>Stripe PM interview questions to practise</h2>\n<ul>\n<li>Describe recursion in a way your grandmother would understand.</li>\n<li>Define the characteristics of a well-crafted API.</li>\n<li>Outline the key metrics Stripe should monitor daily.</li>\n<li>Explain the metrics you would use to judge a product launch.</li>\n<li>Propose improvements to a city transit system.</li>\n<li>Stripe&#39;s website traffic dropped 5 percent. How would you investigate and report it?</li>\n</ul>\n<h2>What wins at Stripe</h2>\n<p>Clear writing and clear thinking. Stripe is known for a strong writing culture, so concise, structured answers carry weight. In technical questions, explain trade-offs in plain language. In product questions, always ask who the developer is and what job they are doing.</p>\n<h2>Product areas worth knowing</h2>\n<p>Payments and checkout, Connect for platforms, Billing, Radar fraud prevention, Terminal, and Treasury and Issuing.</p>\n<h2>A two-week Stripe prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Read Stripe&#39;s API docs for one product and note what makes them good.</p>\n<p><strong>Days 4 to 7.</strong> Technical refresh: REST, webhooks, idempotency, latency, failure handling.</p>\n<p><strong>Days 8 to 11.</strong> Product critique practice on three apps, out loud.</p>\n<p><strong>Days 12 to 14.</strong> Build a ten-minute concept presentation and run a mock loop.</p>\n",
    metaTitle: "Stripe PM Interview Questions, Process and Prep Path (2026)",
    metaDescription: "How the Stripe product manager interview works: product critique, technical and API questions, estimation, the concept presentation, real example questions and a free study path.",
    keywords: [
      "Stripe PM interview",
      "Stripe product manager interview",
      "Stripe PM interview questions",
      "Stripe product manager interview process",
      "fintech product manager interview",
      "payments product manager interview",
      "API product manager interview",
      "technical PM interview questions"
    ],
    accentColor: "#635BFF",
    roles: [
      "PM",
      "Senior PM",
      "Technical PM"
    ],
    rounds: "6 to 8",
    focus: [
      "Technical depth",
      "Product critique",
      "Estimation",
      "Developer empathy"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-27",
        why: "Stripe's developer-first strategy is the foundation of the company. Know why seven lines of code mattered."
      },
      {
        kind: "compare",
        ref: "paypal-vs-stripe",
        why: "The incumbent versus the developer-first challenger."
      },
      {
        kind: "compare",
        ref: "stripe-vs-adyen",
        why: "Adyen wins large enterprises Stripe also wants. Essential for any strategy question."
      },
      {
        kind: "case",
        ref: "cs-147",
        why: "Twilio is the other great API-first company. Useful for comparing developer platform strategies."
      },
      {
        kind: "case",
        ref: "cs-159",
        why: "Plaid sits next to Stripe in the fintech stack. Good for ecosystem questions."
      },
      {
        kind: "answer",
        ref: "what-is-a-take-rate",
        why: "Stripe earns per transaction. Pricing questions start here."
      },
      {
        kind: "answer",
        ref: "what-is-usage-based-pricing",
        why: "Stripe's pricing is usage based. Know the trade-offs."
      },
      {
        kind: "answer",
        ref: "what-is-a-moat",
        why: "Strategy rounds ask where Stripe's advantage comes from when payments look like a commodity."
      }
    ],
    sources: [
      {
        label: "Prepfully: Stripe product manager interview guide",
        url: "https://prepfully.com/interview-guides/stripe-product-manager-interview-guide"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "Is the Stripe PM interview technical?",
        answer: "More than most. Reported questions include defining a well-crafted API and explaining recursion simply, and one onsite round focuses on technical and execution topics. You do not need to be an engineer, but you need to speak fluently about APIs and systems."
      },
      {
        question: "What is the Stripe product critique interview?",
        answer: "One of the two product interviews lets you pick an app and critique and improve it. It combines product judgment with strategy, so pick a product you know deeply and have a view on its business, not just its UI."
      },
      {
        question: "Does Stripe ask for a presentation?",
        answer: "Public guides say candidates give a product concept presentation as part of the onsite, with some prep time beforehand."
      },
      {
        question: "What metrics questions does Stripe ask?",
        answer: "Reported examples include outlining the key metrics Stripe should monitor daily and how you would handle and report a 5 percent drop in Stripe's website traffic to executives."
      }
    ],
  },
  {
    slug: "adobe-pm-interview",
    company: "Adobe",
    region: "Global",
    title: "Adobe PM Interview: Presentation Round, Product Design and Questions",
    eyebrow: "Adobe product manager interview guide",
    summary: "Adobe's PM process is reported as a recruiter call, an HR or hiring manager call with some design or strategy questions, then an onsite of about four interviews with senior PMs covering product design, strategy, analytics and behaviour. A distinctive piece is a 20-minute presentation on a past project followed by 45 minutes of questions, with about five days to prepare.",
    bodyHtml: "<h2>How the Adobe PM interview process works</h2>\n<p>From public prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter call</td>\n<td>About 30 min</td>\n<td>Background, short pitch, past impact</td>\n</tr>\n<tr>\n<td>HR or hiring manager call</td>\n<td>About 30 min</td>\n<td>The role, culture, sometimes design or strategy questions</td>\n</tr>\n<tr>\n<td>Onsite</td>\n<td>About 4 interviews</td>\n<td>Product design, strategy, analytics, presentation, behaviour</td>\n</tr>\n</tbody></table>\n<h2>The rounds</h2>\n<p><strong>Product design.</strong> New features or improvements to existing products, often with AI or machine learning in the mix.</p>\n<p><strong>Product strategy.</strong> Competitive landscape and direction. Expect Figma and Canva to come up.</p>\n<p><strong>Analytical.</strong> Metrics, user feedback and bug trends.</p>\n<p><strong>Presentation.</strong> Twenty minutes on a past project, then 45 minutes of questions.</p>\n<p><strong>Behavioural.</strong> Culture fit, handling failure and disagreement, growth mindset.</p>\n<h2>Adobe PM interview questions to practise</h2>\n<ul>\n<li>What is your favourite product, and what feature would you add? Walk me through your process.</li>\n<li>Have you run A/B tests in your previous roles?</li>\n<li>How would you measure the success of a product?</li>\n<li>Why do you want to work at Adobe?</li>\n<li>Tell me about a time engineering, leadership or design disagreed with your decision.</li>\n<li>Tell me about a time you faced failure and what you did next.</li>\n</ul>\n<h2>What wins at Adobe</h2>\n<p>Respect for professional users. Photoshop and Premiere users have decades of muscle memory, so changes that look obvious to a casual user can break a professional workflow. Show that you think about both the pro and the newcomer, and about how generative AI can help without undermining creators&#39; trust.</p>\n<h2>Product areas worth knowing</h2>\n<p>Creative Cloud (Photoshop, Illustrator, Premiere Pro), Adobe Express, Firefly and generative AI, Document Cloud (Acrobat and Acrobat AI Assistant), and Experience Cloud for marketers. Adobe has large product teams in Noida and Bengaluru.</p>\n<h2>A two-week Adobe prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Try Express and Firefly and compare them with Canva.</p>\n<p><strong>Days 4 to 7.</strong> Build your presentation: one project, problem to result, 20 minutes.</p>\n<p><strong>Days 8 to 11.</strong> Daily design and strategy questions on creative and document products.</p>\n<p><strong>Days 12 to 14.</strong> Behavioural stories and a full mock with Q&amp;A on your presentation.</p>\n",
    metaTitle: "Adobe PM Interview Questions, Presentation Round and Process (2026)",
    metaDescription: "The Adobe product manager interview process: screens, onsite rounds, the 20-minute project presentation, creative and AI product questions, examples for Noida and Bengaluru candidates and a free study path.",
    keywords: [
      "Adobe PM interview",
      "Adobe product manager interview",
      "Adobe PM interview questions",
      "Adobe product manager interview Noida",
      "Adobe product manager interview Bangalore",
      "Adobe presentation round",
      "Adobe Firefly product manager",
      "SaaS product manager interview"
    ],
    accentColor: "#FA0F00",
    roles: [
      "PM",
      "Senior PM",
      "Principal PM"
    ],
    rounds: "5 to 6",
    focus: [
      "Presentation",
      "Product design",
      "Strategy",
      "Analytics"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-adobe-cc-26",
        why: "The move from boxed software to Creative Cloud is Adobe's defining product decision. Know the numbers and the backlash."
      },
      {
        kind: "compare",
        ref: "figma-vs-adobe",
        why: "Figma is the competitor Adobe tried to buy. Expect a strategy question on design tools."
      },
      {
        kind: "compare",
        ref: "canva-vs-adobe",
        why: "Canva won casual creators Adobe once ignored. Useful for Express and growth questions."
      },
      {
        kind: "case",
        ref: "cs-6",
        why: "Figma's browser-first bet explains why collaboration became table stakes in creative tools."
      },
      {
        kind: "case",
        ref: "cs-30",
        why: "Canva's freemium model is the contrast to Adobe's subscription pricing."
      },
      {
        kind: "answer",
        ref: "how-to-price-an-ai-feature",
        why: "Firefly and generative credits make AI pricing a live topic for Adobe PMs."
      },
      {
        kind: "answer",
        ref: "freemium-vs-free-trial",
        why: "Adobe uses trials while rivals use freemium. Have a view on the trade-off."
      },
      {
        kind: "answer",
        ref: "what-is-net-revenue-retention",
        why: "Subscription businesses live on retention and expansion. Know how NRR works."
      }
    ],
    sources: [
      {
        label: "Prepfully: Adobe product manager interview guide",
        url: "https://prepfully.com/interview-guides/adobe-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the Adobe PM presentation round?",
        answer: "Public guides describe a 20-minute presentation on a past project followed by about 45 minutes of questions, with roughly five days to prepare. Choose a project where you can show the problem, your decisions, the trade-offs and a measurable result."
      },
      {
        question: "How many rounds is the Adobe PM interview?",
        answer: "Typically a recruiter call, an HR or hiring manager call, and an onsite of about four interviews covering product design, strategy, analytics, the presentation and behaviour. The exact mix varies, so confirm it with your recruiter."
      },
      {
        question: "Is the Adobe PM interview the same in India?",
        answer: "Public guides do not describe a separate process for Noida or Bengaluru, so expect the same competencies. Ask your recruiter about the presentation and any team-specific rounds."
      },
      {
        question: "What questions does Adobe ask product managers?",
        answer: "Reported examples include your favourite product and what feature you would add, whether you have run A/B tests, how you would measure a product's success, and times engineering or leadership disagreed with you."
      }
    ],
  },
  {
    slug: "salesforce-pm-interview",
    company: "Salesforce",
    region: "Global",
    title: "Salesforce PM Interview: Panel Presentation, Rounds and Questions",
    eyebrow: "Salesforce product manager interview guide",
    summary: "Salesforce's PM process is reported as a recruiter call, a 50 to 60 minute hiring manager interview with product and technical questions, a take-home product proposal presented to a panel of stakeholders for about an hour, and team interviews that probe estimation, technical problems and decision-making. Enterprise thinking and customer focus run through all of it.",
    bodyHtml: "<h2>How the Salesforce PM interview process works</h2>\n<p>From public prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Stage</th>\n<th>Length</th>\n<th>What happens</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter call</td>\n<td>About 30 min</td>\n<td>Eligibility, resume, why Salesforce</td>\n</tr>\n<tr>\n<td>Hiring manager interview</td>\n<td>50 to 60 min</td>\n<td>Product expertise, mostly technical screening</td>\n</tr>\n<tr>\n<td>Panel presentation</td>\n<td>Take-home plus about 1 hour</td>\n<td>A product proposal presented to stakeholders</td>\n</tr>\n<tr>\n<td>Team interviews</td>\n<td>60 to 80 min</td>\n<td>Estimation, technical problems, decisions, track record</td>\n</tr>\n</tbody></table>\n<h2>The panel presentation</h2>\n<p>The take-home is a full product proposal: the problem, the features, how you prioritised them, user stories, a mock or prototype and a roadmap. Panels push on launch strategy, risks and how you would win back customers who stopped using a product. Lead with the customer problem and the business outcome, then the features.</p>\n<h2>Salesforce PM interview questions to practise</h2>\n<ul>\n<li>What do you know about Salesforce?</li>\n<li>Tell me about one of your favourite products and why.</li>\n<li>What do you think is the hardest part of product management?</li>\n<li>How do you keep developers motivated and producing high-quality work?</li>\n<li>Tell me about a time you persuaded engineers to build a specific feature.</li>\n<li>How would you reduce risk when developing a product?</li>\n<li>How would you estimate the calories in a typical mid-sized grocery store?</li>\n</ul>\n<h2>What wins at Salesforce</h2>\n<p>Enterprise empathy. Salesforce customers configure, extend and integrate the product, and a change that delights one user can break an admin&#39;s workflow across thousands of seats. Talk about admins, developers and end users as separate customers, and about trust, because reliability and data security are central to how Salesforce sells.</p>\n<h2>Product areas worth knowing</h2>\n<p>Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, Slack, Tableau, MuleSoft, Data Cloud and Agentforce, Salesforce&#39;s AI agent platform.</p>\n<h2>A two-week Salesforce prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Sign up for a free developer org and build one small workflow.</p>\n<p><strong>Days 4 to 8.</strong> Build a practice product proposal end to end and present it to a friend.</p>\n<p><strong>Days 9 to 11.</strong> Technical and estimation drills.</p>\n<p><strong>Days 12 to 14.</strong> Behavioural stories about engineering partnership and enterprise customers.</p>\n",
    metaTitle: "Salesforce PM Interview Questions, Presentation and Process (2026)",
    metaDescription: "The Salesforce product manager interview process: recruiter and hiring manager screens, the take-home panel presentation, enterprise SaaS questions with examples for Hyderabad and Bengaluru candidates, and a free study path.",
    keywords: [
      "Salesforce PM interview",
      "Salesforce product manager interview",
      "Salesforce PM interview questions",
      "Salesforce panel presentation",
      "Salesforce product manager interview Hyderabad",
      "Salesforce APM interview",
      "enterprise SaaS PM interview",
      "CRM product manager interview"
    ],
    accentColor: "#00A1E0",
    roles: [
      "APM",
      "PM",
      "Senior PM",
      "Director PM"
    ],
    rounds: "4 to 6",
    focus: [
      "Panel presentation",
      "Enterprise customers",
      "Technical screening",
      "Prioritisation"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-136",
        why: "No Software was how Salesforce created cloud CRM. Interviewers expect you to know the company's founding bet."
      },
      {
        kind: "compare",
        ref: "salesforce-vs-hubspot",
        why: "Enterprise-first versus SMB-first CRM. Essential for strategy questions."
      },
      {
        kind: "compare",
        ref: "zoho-vs-salesforce",
        why: "Zoho is the Indian challenger. Useful for India-based roles."
      },
      {
        kind: "compare",
        ref: "atlassian-vs-salesforce",
        why: "Sales-led versus product-led enterprise software."
      },
      {
        kind: "case",
        ref: "cs-18",
        why: "HubSpot's inbound strategy explains how a rival grew from below."
      },
      {
        kind: "answer",
        ref: "horizontal-vs-vertical-saas",
        why: "Salesforce sells horizontal clouds into vertical industries. Know the tension."
      },
      {
        kind: "answer",
        ref: "what-is-net-revenue-retention",
        why: "Enterprise SaaS lives on expansion revenue."
      },
      {
        kind: "answer",
        ref: "what-is-a-go-to-market-strategy",
        why: "The panel presentation often asks for a launch plan."
      },
      {
        kind: "answer",
        ref: "what-is-churn-rate",
        why: "Winning back customers who stopped using a product is a reported case theme."
      }
    ],
    sources: [
      {
        label: "Prepfully: Salesforce product manager interview guide",
        url: "https://prepfully.com/interview-guides/salesforce-product-manager-interview-guide"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the Salesforce PM panel presentation?",
        answer: "Public guides describe a take-home assignment that is essentially a product proposal (features, prioritisation, user stories, a mock or prototype and a roadmap), presented to a panel of stakeholders for about an hour. Rehearse it with peers before the day."
      },
      {
        question: "How technical is the Salesforce PM interview?",
        answer: "The hiring manager interview is described as mostly technical screening, including product design and algorithms. Expect follow-up technical and estimation questions in the team interviews too."
      },
      {
        question: "What questions does Salesforce ask PM candidates?",
        answer: "Reported examples include what you know about Salesforce, one of your favourite products, how you keep developers motivated, how you would reduce risk in product development and how you would cut Salesforce's operating costs."
      },
      {
        question: "Does Salesforce hire APMs in India?",
        answer: "Salesforce has large product teams in Hyderabad and Bengaluru. Public guides do not describe a separate APM process, so check the specific posting and ask your recruiter."
      }
    ],
  },
  {
    slug: "flipkart-pm-interview",
    company: "Flipkart",
    region: "India",
    title: "Flipkart PM Interview: Rounds, APM Questions, Guesstimates and Prep Path",
    eyebrow: "Flipkart product manager and APM interview guide",
    summary: "Flipkart's PM process is reported as seven or eight conversations in two phases. Phase one is an exploratory chat with a hiring manager and a technical screen with a peer. Phase two covers problem solving (with estimation), product thinking, business understanding, engineering understanding, team fit and culture fit. Expect India-scale e-commerce problems throughout.",
    bodyHtml: "<h2>How the Flipkart PM interview process works</h2>\n<p>From public prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Phase</th>\n<th>Round</th>\n<th>What it tests</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>Exploratory discussion</td>\n<td>Background, passion for the role, eligibility</td>\n</tr>\n<tr>\n<td>1</td>\n<td>Technical phone screen (may be skipped)</td>\n<td>Data analysis, domain and PM skills</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Problem solving</td>\n<td>Structured thinking, estimation, metrics</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Product thinking</td>\n<td>Customer empathy, vision, roadmap for vague problems</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Business understanding</td>\n<td>Strategy and competitive landscape</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Engineering understanding</td>\n<td>Engineering trade-offs, SDLC and PDLC</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Team fit</td>\n<td>Self-awareness, leadership, stakeholder management</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Culture fit</td>\n<td>Alignment with Flipkart&#39;s values</td>\n</tr>\n</tbody></table>\n<h2>Flipkart PM interview questions to practise</h2>\n<ul>\n<li>Which product do you like most, and why?</li>\n<li>Which achievement are you most proud of?</li>\n<li>What could Flipkart do better?</li>\n<li>Guesstimate the number of potholes in Bengaluru.</li>\n<li>What is the best way to increase engagement on Flipkart?</li>\n<li>How would you launch a groceries product on Flipkart?</li>\n<li>From a product philosophy view, what makes Netflix different from YouTube?</li>\n<li>Can you measure selection gaps on Flipkart, and how would you close them?</li>\n<li>Design an end-to-end URL shortener.</li>\n<li>Design a product to help people buy cars.</li>\n</ul>\n<h2>What wins at Flipkart</h2>\n<p>India context, specifically. Flipkart&#39;s next customers are in smaller cities, often on low-end Android phones, often shopping in their own language and paying cash on delivery. Answers that design only for a metro user on fast internet miss the point. Bring in sellers, logistics and returns, which are where Indian e-commerce economics are won or lost.</p>\n<h2>Product areas worth knowing</h2>\n<p>The core marketplace and search, Big Billion Days, Flipkart Minutes (quick commerce), Shopsy, Flipkart Pay Later and payments (and the PhonePe history), Myntra in fashion, and Ekart logistics.</p>\n<h2>A two-week Flipkart prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Order something on Flipkart and Meesho and compare every step.</p>\n<p><strong>Days 4 to 7.</strong> One guesstimate and one metric question daily, out loud.</p>\n<p><strong>Days 8 to 10.</strong> Business and strategy: Flipkart versus Amazon, Meesho and quick commerce.</p>\n<p><strong>Days 11 to 14.</strong> Engineering basics (system design vocabulary) and team fit stories, then a mock loop.</p>\n",
    metaTitle: "Flipkart PM Interview Questions, APM Rounds and Guesstimates (2026)",
    metaDescription: "The Flipkart product manager and APM interview process: two phases, seven to eight rounds, guesstimates, product thinking, business and engineering rounds with real questions, plus a free study path.",
    keywords: [
      "Flipkart PM interview",
      "Flipkart product manager interview",
      "Flipkart APM interview",
      "Flipkart PM interview questions",
      "Flipkart associate product manager",
      "Flipkart guesstimate questions",
      "Flipkart product manager interview process",
      "Flipkart APM interview questions",
      "ecommerce product manager interview India",
      "PM interview India"
    ],
    accentColor: "#2874F0",
    roles: [
      "APM",
      "PM",
      "Senior PM",
      "Director PM"
    ],
    rounds: "7 to 8",
    focus: [
      "Problem solving",
      "Product thinking",
      "Business understanding",
      "Engineering understanding"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-70",
        why: "Walmart, Flipkart's parent, tied site speed to conversion. A strong example for performance and conversion questions."
      },
      {
        kind: "case",
        ref: "cs-60",
        why: "Meesho grew through resellers in smaller towns, the segment Flipkart competes hardest for."
      },
      {
        kind: "compare",
        ref: "meesho-vs-walmart",
        why: "Social commerce versus big-box retail logic, with direct relevance to Flipkart's strategy."
      },
      {
        kind: "compare",
        ref: "nykaa-vs-amazon",
        why: "How a vertical specialist competes with a horizontal marketplace in India."
      },
      {
        kind: "case",
        ref: "cs-169",
        why: "Lenskart's omnichannel model is good background for categories where touch and trust matter."
      },
      {
        kind: "answer",
        ref: "what-is-a-two-sided-marketplace",
        why: "Buyers and sellers both have to win. Flipkart questions often hide the seller side."
      },
      {
        kind: "answer",
        ref: "what-is-cohort-analysis",
        why: "Engagement and retention questions want cohort thinking, not totals."
      },
      {
        kind: "answer",
        ref: "what-is-ab-testing",
        why: "Conversion questions end with how you would test the fix."
      },
      {
        kind: "answer",
        ref: "what-is-tam-sam-som",
        why: "Category launch questions, such as groceries, start with sizing."
      }
    ],
    sources: [
      {
        label: "Prepfully: Flipkart product manager interview guide",
        url: "https://prepfully.com/interview-guides/flipkart-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "How many rounds is the Flipkart PM interview?",
        answer: "Public guides describe seven to eight rounds in two phases: an exploratory hiring manager chat and a technical peer screen, then problem solving, product thinking, business understanding, engineering understanding, team fit and culture fit. The peer screen is sometimes skipped."
      },
      {
        question: "Does Flipkart ask guesstimates in PM interviews?",
        answer: "Yes, inside the problem-solving round rather than as a separate round. A reported example is estimating the number of potholes in Bengaluru. Interviewers grade structure and comfort with numbers."
      },
      {
        question: "What is the engineering understanding round at Flipkart?",
        answer: "It checks whether you understand engineering trade-offs and the software and product development lifecycle. A reported question asks you to design an end-to-end URL shortener."
      },
      {
        question: "How do I prepare for the Flipkart APM interview?",
        answer: "Practise guesstimates and metric questions on Indian e-commerce, use the Flipkart app with a critical eye, and prepare a view on how Flipkart competes with Amazon, Meesho and quick commerce. APM loops lean on problem solving and product thinking more than on past ownership."
      }
    ],
  },
  {
    slug: "swiggy-pm-interview",
    company: "Swiggy",
    region: "India",
    title: "Swiggy PM Interview: Rounds, Instamart Cases and Questions",
    eyebrow: "Swiggy product manager interview guide",
    summary: "Swiggy does not publish a fixed PM process, and candidate reports vary: one to four case rounds plus HR for full-time roles. The cases cluster around estimation, quick commerce, category growth, metric diagnosis and product design, followed by a resume deep dive and an HR conversation. Every answer is expected to keep customers, restaurants and delivery partners in view.",
    bodyHtml: "<h2>How the Swiggy PM interview process works</h2>\n<p>Swiggy does not publish a PM process, so everything here comes from candidate reports and prep guides, and individual loops vary.</p>\n<table>\n<thead>\n<tr>\n<th>Reported stage</th>\n<th>What it covers</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Case rounds (1 to 4)</td>\n<td>Estimation, quick commerce, category growth, metrics, product design</td>\n</tr>\n<tr>\n<td>Resume deep dive</td>\n<td>Past projects, product problems you solved, where you see yourself</td>\n</tr>\n<tr>\n<td>HR conversation</td>\n<td>Motivation, role fit, values</td>\n</tr>\n</tbody></table>\n<p>One prep guide estimates the weighting at roughly product sense and metrics 45 percent, business cases 25 percent, behavioural 20 percent and estimation 10 percent, without saying how it arrived at those numbers.</p>\n<h2>Swiggy PM interview questions to practise</h2>\n<ul>\n<li>Estimate food deliveries per minute on Swiggy.</li>\n<li>How would you help users find the best dine-in restaurants on Swiggy?</li>\n<li>How would you improve feedback updates for restaurants?</li>\n<li>Instamart deliveries in a Tier-1 city have slowed since last week. Find the root cause.</li>\n<li>Swiggy orders fell 20 percent week on week. Diagnose it with metrics.</li>\n<li>Design a feature that catches AI-written reviews.</li>\n<li>Plan a product-led way to grow food delivery revenue 20 percent.</li>\n</ul>\n<p>The first three come from candidate reports (paraphrased by the guide); the rest are titles from a prep site&#39;s question bank.</p>\n<h2>What wins at Swiggy</h2>\n<p>Three-sided thinking and real numbers. A discount that lifts orders can crush restaurant margins or overload delivery partners at peak, and interviewers will push on exactly that. Use rupee arithmetic: average order value, commission, delivery cost per order. And show you understand why quick commerce changes the game, from dark-store density to basket size.</p>\n<h2>Product areas worth knowing</h2>\n<p>Food delivery, Instamart, Dineout, Swiggy One membership, Bolt fast delivery, restaurant partner tools and the delivery partner app.</p>\n<h2>A two-week Swiggy prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Order on Swiggy and Instamart and note every promise the app makes about time.</p>\n<p><strong>Days 4 to 8.</strong> Daily metric drop and guesstimate drills on food and grocery.</p>\n<p><strong>Days 9 to 11.</strong> Category and strategy cases: Instamart versus Blinkit and Zepto.</p>\n<p><strong>Days 12 to 14.</strong> Resume deep dive prep and an HR mock.</p>\n",
    metaTitle: "Swiggy PM Interview Questions, Rounds and Prep Path (2026)",
    metaDescription: "The Swiggy product manager interview from candidate reports: rounds, Instamart and food delivery cases, guesstimates, metric drops and product design questions, plus a free study path.",
    keywords: [
      "Swiggy PM interview",
      "Swiggy product manager interview",
      "Swiggy PM interview questions",
      "Swiggy APM interview",
      "Swiggy Instamart product manager",
      "Swiggy product manager interview process",
      "food delivery PM interview",
      "quick commerce PM interview",
      "PM interview India"
    ],
    accentColor: "#FC8019",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "3 to 6",
    focus: [
      "Marketplace",
      "Metric diagnosis",
      "Estimation",
      "Category strategy"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-56",
        why: "Instamart is Swiggy's biggest bet beyond food. Expect quick commerce cases."
      },
      {
        kind: "compare",
        ref: "swiggy-vs-zomato",
        why: "The rivalry every Swiggy interviewer will ask about."
      },
      {
        kind: "compare",
        ref: "zepto-vs-blinkit",
        why: "The quick commerce field Instamart competes in."
      },
      {
        kind: "case",
        ref: "cs-swish-10min-2026",
        why: "Ten-minute food delivery is a live strategic question for Swiggy."
      },
      {
        kind: "case",
        ref: "cs-85",
        why: "Dunzo's collapse is the cautionary tale for hyperlocal unit economics."
      },
      {
        kind: "compare",
        ref: "doordash-vs-swiggy",
        why: "How the US leader and Swiggy built different delivery models."
      },
      {
        kind: "answer",
        ref: "what-is-a-two-sided-marketplace",
        why: "Swiggy is a three-sided marketplace. Name all three sides early in every answer."
      },
      {
        kind: "answer",
        ref: "what-is-a-guardrail-metric",
        why: "Growth answers need a guardrail on delivery time, cancellations or partner earnings."
      },
      {
        kind: "answer",
        ref: "what-is-a-take-rate",
        why: "Commission and delivery fees drive restaurant and customer behaviour. Know the economics."
      }
    ],
    sources: [
      {
        label: "Interview Query: Swiggy product manager interview guide (candidate reports)",
        url: "https://www.interviewquery.com/guides/swiggy-product-manager"
      },
      {
        label: "PracHub: Swiggy product manager interview guide",
        url: "https://prachub.com/interview-guide/swiggy-product-manager-interview-guide"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "How many rounds is the Swiggy PM interview?",
        answer: "It varies. Candidate reports describe anywhere from one to four case rounds plus an HR conversation for full-time roles, often with a resume deep dive. Ask your recruiter for the structure of your loop."
      },
      {
        question: "What kind of cases does Swiggy ask?",
        answer: "Reported themes include estimating deliveries per minute, quick commerce cases, growing a category or brand, choosing success metrics, root-causing slower Instamart deliveries and diagnosing a sudden fall in orders."
      },
      {
        question: "Does Swiggy ask guesstimates?",
        answer: "Yes. Reported examples include estimating Swiggy food deliveries per minute and Swiggy's nationwide delivery throughput in an hour. Bring in rupee and order arithmetic early."
      },
      {
        question: "How do I stand out in a Swiggy PM interview?",
        answer: "Keep all sides of the marketplace in view (customers, restaurants or stores, and delivery partners), use real unit economics, and show that you understand Instamart and quick commerce as well as food delivery."
      }
    ],
  },
  {
    slug: "zomato-pm-interview",
    company: "Zomato",
    region: "India",
    title: "Zomato PM Interview: Product Sense Cases, Blinkit and Questions",
    eyebrow: "Zomato and Blinkit product manager interview guide",
    summary: "Zomato does not publish its PM process. Candidate reports describe a recruiter conversation and one or more deep product rounds on ownership, estimation and company fit, and prep guides show a heavy tilt towards product design and strategy cases on food delivery, Blinkit's quick commerce and District. Interviewers probe for clear ownership, trade-offs and metrics.",
    bodyHtml: "<h2>How the Zomato PM interview process works</h2>\n<p>Zomato does not publish a PM process. From candidate reports and prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Reported stage</th>\n<th>What it covers</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Recruiter screen</td>\n<td>Work experience, why you want to switch</td>\n</tr>\n<tr>\n<td>Product rounds</td>\n<td>A product you led, estimation, company fit, product cases</td>\n</tr>\n<tr>\n<td>Leadership conversation (senior roles)</td>\n<td>Strategy and fit</td>\n</tr>\n</tbody></table>\n<p>One prep site&#39;s question bank is 86 percent product design and strategy, which matches what candidates describe: Zomato interviews are product-thinking conversations first.</p>\n<h2>Zomato PM interview questions to practise</h2>\n<ul>\n<li>What product that you led are you most proud of, and why?</li>\n<li>Why Blinkit?</li>\n<li>Multi-restaurant orders: go or no-go, and how would you launch?</li>\n<li>Diagnose and fix a sudden rise in missing-item orders.</li>\n<li>Make restaurant scores trustworthy across dine-in and delivery.</li>\n<li>Evaluate a bet on 10-minute food delivery: need, feasibility and risks.</li>\n<li>Choose a segment and prioritise improvements to the consumer app.</li>\n</ul>\n<p>The first two come from a candidate report; the rest are titles from a prep site&#39;s question bank.</p>\n<h2>What wins at Zomato</h2>\n<p>Clear verdicts. When a case asks for a decision, make one, then name the assumptions behind it and the metric level that would reverse it. Name every party a change affects (customer, restaurant, delivery partner, restaurant staff) and who absorbs the cost. Use round numbers and say how you would validate them.</p>\n<h2>Product areas worth knowing</h2>\n<p>Food delivery, Blinkit quick commerce, District for dining out and events, Hyperpure supplies for restaurants, Zomato Gold, and the delivery partner app.</p>\n<h2>A two-week Zomato prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Use Zomato, Blinkit and District back to back.</p>\n<p><strong>Days 4 to 8.</strong> Daily product design cases with a verdict and a reversal condition.</p>\n<p><strong>Days 9 to 11.</strong> Metrics and test design on missing items, ratings and delivery time.</p>\n<p><strong>Days 12 to 14.</strong> Write your &quot;product I am proud of&quot; story three ways: two minutes, five minutes and fifteen.</p>\n",
    metaTitle: "Zomato PM Interview Questions, Blinkit Cases and Prep Path (2026)",
    metaDescription: "The Zomato and Blinkit product manager interview from candidate reports: rounds, product sense and strategy cases, estimation and metrics questions with examples, plus a free study path.",
    keywords: [
      "Zomato PM interview",
      "Zomato product manager interview",
      "Zomato PM interview questions",
      "Zomato APM interview",
      "Blinkit product manager interview",
      "Zomato associate product manager",
      "Zomato product manager interview process",
      "food delivery PM interview",
      "PM interview India"
    ],
    accentColor: "#E23744",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "3 to 5",
    focus: [
      "Product design",
      "Strategy",
      "Ownership",
      "Metrics"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-66",
        why: "The Blinkit acquisition reshaped Zomato. Expect a question on why it bet on quick commerce."
      },
      {
        kind: "compare",
        ref: "swiggy-vs-zomato",
        why: "The core rivalry. Know where each one leads and why."
      },
      {
        kind: "compare",
        ref: "zepto-vs-blinkit",
        why: "Blinkit's main quick commerce rival, side by side."
      },
      {
        kind: "case",
        ref: "cs-swish-10min-2026",
        why: "Ten-minute food delivery is a reported Zomato case theme."
      },
      {
        kind: "case",
        ref: "cs-84",
        why: "Zepto's model is the benchmark Blinkit is measured against."
      },
      {
        kind: "answer",
        ref: "what-is-a-north-star-metric",
        why: "Product cases end with how you would measure success. Pick and defend one metric."
      },
      {
        kind: "answer",
        ref: "what-is-network-effects",
        why: "Restaurant listings and reviews compound. Know where Zomato's network effects are real."
      },
      {
        kind: "answer",
        ref: "what-is-ab-testing",
        why: "Zomato cases often ask for a test design with primary and guardrail metrics."
      },
      {
        kind: "answer",
        ref: "what-is-a-take-rate",
        why: "Restaurant commissions sit at the centre of most strategy questions."
      }
    ],
    sources: [
      {
        label: "PracHub: Zomato product manager interview guide",
        url: "https://prachub.com/interview-guide/zomato-product-manager-interview-guide"
      },
      {
        label: "Aced (formerly Exponent): Zomato PM interview experience",
        url: "https://www.aced.io/experiences/zomato-product-manager-interview-668683"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the Zomato PM interview process?",
        answer: "Zomato does not publish one. Candidate reports describe a recruiter screen on experience and motivation, then one or more deep product rounds covering a product you led, estimation and company fit. Loops vary by team and level."
      },
      {
        question: "What questions does Zomato ask PM candidates?",
        answer: "Reported questions include which product you led that you are most proud of and why, an estimation of API calls for an app, and why Blinkit. Prep guides list cases such as a go or no-go call on multi-restaurant orders and fixing a rise in missing-item orders."
      },
      {
        question: "Does the Zomato interview include Blinkit questions?",
        answer: "Often. Candidates report being asked why Blinkit, and prep guides include cases on 10-minute food delivery. Know how quick commerce economics differ from food delivery."
      },
      {
        question: "What do Zomato interviewers probe for?",
        answer: "Clear ownership, trade-offs and metrics. One candidate noted that broad early answers were pushed back on until they named exactly what they owned and what moved."
      }
    ],
  },
  {
    slug: "razorpay-pm-interview",
    company: "Razorpay",
    region: "India",
    title: "Razorpay PM Interview: The Six Skills Razorpay Tests, With Questions",
    eyebrow: "Razorpay product manager interview guide",
    summary: "Razorpay has written publicly about how it hires PMs. It assesses six skill areas: product thinking, problem solving, business acumen, technology grounding, strategic thinking and planning, and data analytics. Its own sample questions range from designing a delivery app for Swiggy to diagnosing a 10 percent conversion drop on Flipkart and pricing Swiggy Super.",
    bodyHtml: "<h2>How Razorpay hires PMs</h2>\n<p>Razorpay has published how it evaluates product managers. It does not specify the number or order of rounds, but it is explicit about the skills, and it shares sample questions for each.</p>\n<table>\n<thead>\n<tr>\n<th>Skill area</th>\n<th>What it tests</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Product thinking</td>\n<td>Breaking down a product problem and defending a high-quality solution, like a mini PRD</td>\n</tr>\n<tr>\n<td>Problem solving</td>\n<td>Structuring a new problem, finding the root cause, going deep on the top one or two fixes</td>\n</tr>\n<tr>\n<td>Business acumen</td>\n<td>Business context, business models and strategy</td>\n</tr>\n<tr>\n<td>Technology grounding</td>\n<td>Feasibility, high-level architecture, technical constraints, rough sizing</td>\n</tr>\n<tr>\n<td>Strategic thinking and planning</td>\n<td>Vision, quarterly and yearly goals, turning them into a roadmap</td>\n</tr>\n<tr>\n<td>Data analytics</td>\n<td>Named as a skill area</td>\n</tr>\n</tbody></table>\n<h2>Razorpay&#39;s own sample questions</h2>\n<p><strong>Product thinking</strong></p>\n<ul>\n<li>Design a delivery executive app for Swiggy.</li>\n<li>Design a washing machine for blind people.</li>\n<li>Design an elevator system.</li>\n</ul>\n<p><strong>Problem solving</strong></p>\n<ul>\n<li>Diagnose a 10 percent conversion drop in the Flipkart app.</li>\n<li>Improve Amazon&#39;s signup conversion.</li>\n<li>Should Oyo&#39;s mobile ads send users to an app download or the mobile site?</li>\n</ul>\n<p><strong>Business acumen</strong></p>\n<ul>\n<li>Propose a monetisation strategy for Medium.</li>\n<li>How would you approach pricing for Swiggy Super?</li>\n</ul>\n<p><strong>Technology grounding</strong></p>\n<ul>\n<li>Describe your current product&#39;s architecture.</li>\n<li>Define the non-functional requirements for Flipkart&#39;s progressive web app.</li>\n</ul>\n<p><strong>Strategic thinking</strong></p>\n<ul>\n<li>What is your company&#39;s forward-looking strategy, and how does it differ from competitors?</li>\n<li>What would a one-year roadmap for Amazon Prime look like?</li>\n</ul>\n<h2>What wins at Razorpay</h2>\n<p>Comfort zooming in and out. Razorpay says its PMs set strategy and then run execution across functions, so practise moving from a one-year roadmap to the API detail that blocks it within the same answer. In payments, reliability, compliance and merchant trust are the hidden constraints behind most product decisions; bring them up before the interviewer does.</p>\n<h2>Product areas worth knowing</h2>\n<p>Payment gateway and checkout, Magic Checkout, payment links and pages, RazorpayX business banking and payroll, subscriptions, and the compliance environment set by the RBI and UPI rails.</p>\n<h2>A two-week Razorpay prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path and Razorpay&#39;s own hiring article.</p>\n<p><strong>Days 4 to 8.</strong> Work through every sample question above, out loud, timed.</p>\n<p><strong>Days 9 to 11.</strong> Draw the architecture of a product you have worked on and explain it in five minutes.</p>\n<p><strong>Days 12 to 14.</strong> Build a one-year roadmap for a Razorpay product and defend it in a mock.</p>\n",
    metaTitle: "Razorpay PM Interview Questions and the 6 Skills It Tests (2026)",
    metaDescription: "How Razorpay hires product managers, from Razorpay's own blog: the six skill areas it assesses, its sample interview questions, the fintech context to know and a free study path.",
    keywords: [
      "Razorpay PM interview",
      "Razorpay product manager interview",
      "Razorpay PM interview questions",
      "Razorpay APM interview",
      "Razorpay product manager interview process",
      "fintech product manager interview India",
      "payments PM interview",
      "PM interview India"
    ],
    accentColor: "#3395FF",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "4 to 6",
    focus: [
      "Product thinking",
      "Problem solving",
      "Business acumen",
      "Technology grounding"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-52",
        why: "Razorpay's own pivot into a full-stack fintech. Know the company story before you walk in."
      },
      {
        kind: "case",
        ref: "cs-88",
        why: "Magic Checkout is a conversion product. It fits Razorpay's problem-solving questions about checkout drop-off."
      },
      {
        kind: "compare",
        ref: "razorpay-vs-stripe",
        why: "The global benchmark Razorpay is most often compared with."
      },
      {
        kind: "compare",
        ref: "razorpay-vs-paytm",
        why: "The Indian payments field from the merchant side."
      },
      {
        kind: "case",
        ref: "cs-57",
        why: "UPI changed Indian payments. PhonePe's strategy shows how."
      },
      {
        kind: "case",
        ref: "cs-27",
        why: "Stripe's developer-first approach is the model Razorpay grew up alongside."
      },
      {
        kind: "answer",
        ref: "what-is-a-technical-product-manager",
        why: "Razorpay tests technology grounding. This explains what that means for a PM."
      },
      {
        kind: "answer",
        ref: "what-is-a-take-rate",
        why: "Payment businesses earn per transaction. Business acumen questions start here."
      },
      {
        kind: "answer",
        ref: "how-to-price-a-product",
        why: "Razorpay's own sample asks how you would price Swiggy Super."
      }
    ],
    sources: [
      {
        label: "Razorpay: How we hire Product Managers at Razorpay (official)",
        url: "https://razorpay.com/unfiltered/how-we-hire-product-managers-and-what-to-expect-in-your-pm-interviews-at-razorpay/"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What skills does Razorpay test in PM interviews?",
        answer: "Razorpay names six: product thinking, problem solving, business acumen, technology grounding, strategic thinking and planning, and data analytics."
      },
      {
        question: "Do Razorpay PMs need to code?",
        answer: "No. Razorpay says candidates are not expected to code but should be able to assess feasibility, understand high-level architecture, spot technical constraints and size features roughly. One of its sample questions asks you to describe your current product's architecture."
      },
      {
        question: "What sample questions has Razorpay shared?",
        answer: "Examples from Razorpay's own article include designing a delivery executive app for Swiggy, designing a washing machine for blind people, diagnosing a 10 percent conversion drop on Flipkart, a monetisation strategy for Medium, pricing Swiggy Super and a one-year roadmap for Amazon Prime."
      },
      {
        question: "What traits does Razorpay look for in PMs?",
        answer: "Razorpay describes good PMs as decisive, not afraid of owning new things, comfortable in a chaotic environment and able to rally a team towards a common mission, zooming out for strategy and in for execution."
      }
    ],
  },
  {
    slug: "cred-pm-interview",
    company: "CRED",
    region: "India",
    title: "CRED PM Interview: What to Expect and How to Prepare",
    eyebrow: "CRED product manager interview guide",
    summary: "CRED does not publish its PM interview process and candidate reports are scarce, so treat any round-by-round claim with care. What its PM job postings consistently ask for is clearer: end-to-end ownership of consumer products in regulated finance, data-driven metrics and funnels, close work with risk, compliance and engineering, and a high bar on design and craft.",
    bodyHtml: "<h2>What we know about the CRED PM interview</h2>\n<p>CRED does not publish its PM process, and we could not find enough candidate reports to describe a reliable round-by-round loop. Rather than guess, this guide focuses on what CRED&#39;s own PM job postings consistently ask for, and on the problems CRED actually faces.</p>\n<h2>What CRED&#39;s PM roles ask for</h2>\n<ul>\n<li>Ownership of consumer products end to end, ideally in regulated industries.</li>\n<li>Using data to define metrics and analyse funnels.</li>\n<li>Working closely with risk, compliance and engineering.</li>\n<li>Breaking ambiguous problems into scoped, measurable plans.</li>\n<li>High ownership with little hand-holding.</li>\n</ul>\n<h2>Cases worth practising for CRED</h2>\n<p>These are practice prompts drawn from CRED&#39;s real product questions, not reported interview questions:</p>\n<ul>\n<li>How should CRED make money from a members-only credit card rewards app without breaking its premium feel?</li>\n<li>How would you grow the number of members active every week?</li>\n<li>Redesign the bill payment flow for a first-time user without adding risk.</li>\n<li>A new rewards campaign doubled opens but not payments. What happened?</li>\n<li>Should CRED launch a product for users outside its high-credit-score base?</li>\n</ul>\n<h2>What wins at CRED</h2>\n<p>Taste plus rigour. CRED is known for unusually polished design, so interviewers care about how a product feels, not only what it does. Pair that with sharp funnel and metric thinking, because rewards-led engagement can look healthy on the surface while the business metric stays flat. And because every product touches credit or payments, show that you think about fraud, compliance and trust as design inputs, not afterthoughts.</p>\n<h2>Product areas worth knowing</h2>\n<p>Credit card bill payments and rewards, UPI payments, credit products, the rewards store, and the membership model built around creditworthy users.</p>\n<h2>A two-week CRED prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Use CRED for a week and screenshot every flow you would change.</p>\n<p><strong>Days 4 to 8.</strong> Daily product design questions with a fintech constraint (KYC, fraud, regulation).</p>\n<p><strong>Days 9 to 11.</strong> Monetisation and engagement cases with real funnel metrics.</p>\n<p><strong>Days 12 to 14.</strong> Ownership stories and a mock interview focused on design critique.</p>\n",
    metaTitle: "CRED PM Interview Questions and Prep Guide (2026)",
    metaDescription: "How to prepare for a CRED product manager interview: what CRED's PM roles ask for, the design-led product culture, fintech cases on rewards, engagement and monetisation, and a free study path.",
    keywords: [
      "CRED PM interview",
      "CRED product manager interview",
      "CRED PM interview questions",
      "CRED APM interview",
      "CRED product manager interview process",
      "fintech product manager interview India",
      "consumer fintech PM interview",
      "PM interview India"
    ],
    accentColor: "#1A1A1A",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "Varies",
    focus: [
      "Product design",
      "Consumer fintech",
      "Data and funnels",
      "Ownership"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-51",
        why: "CRED's design-first approach to fintech. The single most important read before a CRED interview."
      },
      {
        kind: "compare",
        ref: "cred-vs-monzo",
        why: "Two design-led fintechs with very different paths to revenue."
      },
      {
        kind: "case",
        ref: "cs-34",
        why: "Monzo's hot coral card shows how design became distribution for a bank."
      },
      {
        kind: "case",
        ref: "cs-supermoney-upi-2026",
        why: "Credit-first UPI is live competition in CRED's space."
      },
      {
        kind: "case",
        ref: "cs-61",
        why: "Slice's credit pivot is a close neighbour of CRED's customer base."
      },
      {
        kind: "answer",
        ref: "what-is-the-hook-model",
        why: "CRED's engagement relies on rewards loops. Know the model and its limits."
      },
      {
        kind: "answer",
        ref: "vanity-metrics",
        why: "Engagement on a rewards app can flatter. Show you can tell real usage from vanity."
      },
      {
        kind: "answer",
        ref: "what-is-a-moat",
        why: "Monetising a members-only, high-credit-score base is CRED's long-running strategic question."
      }
    ],
    sources: [
      {
        label: "PracHub: CRED product manager interview guide",
        url: "https://prachub.com/interview-guide/cred-product-manager-interview-guide"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the CRED PM interview process?",
        answer: "CRED does not publish one, and public candidate reports for PM roles are rare. Ask your recruiter for the structure. Expect product design and strategy conversations, given CRED's culture and what its job postings emphasise."
      },
      {
        question: "What does CRED look for in product managers?",
        answer: "Its PM postings ask for end-to-end ownership of consumer products, ideally in regulated industries, using data to define metrics and analyse funnels, working closely with risk, compliance and engineering, and breaking ambiguous problems into measurable plans with little hand-holding."
      },
      {
        question: "What cases should I practise for CRED?",
        answer: "Monetising a members-only credit card rewards app, growing the number of members active every week, and designing a high-craft consumer flow in a regulated product like bill payments or credit are all close to CRED's real problems."
      },
      {
        question: "How important is design in a CRED interview?",
        answer: "Very. CRED built its brand on design and craft, so expect to defend visual and interaction choices, not just features and metrics."
      }
    ],
  },
  {
    slug: "phonepe-pm-interview",
    company: "PhonePe",
    region: "India",
    title: "PhonePe PM Interview: What to Expect, Questions and Prep Path",
    eyebrow: "PhonePe product manager interview guide",
    summary: "PhonePe does not publish its PM process, and public candidate reports are thin. The one recent report we found described a conversation weighted towards career history and motivation, with some product strategy. PhonePe's PM postings ask for a strong point of view on the whole business and a clear grasp of cost and revenue implications, so prepare for unit economics as much as product design.",
    bodyHtml: "<h2>What we know about the PhonePe PM interview</h2>\n<p>PhonePe does not publish its PM interview process, and public reports are thin. The one recent candidate account we found did not list rounds; it described a lot of time spent on why the candidate left or stayed at previous jobs, and product strategy questions that felt more generic than expected. We would not draw a round-by-round map from one report, so this guide focuses on preparation.</p>\n<h2>What PhonePe&#39;s PM roles ask for</h2>\n<p>PhonePe&#39;s senior PM postings ask for a strong point of view on all aspects of the business and an understanding of cost and revenue implications. That tells you a lot: expect to be pushed on unit economics, not only on user experience.</p>\n<h2>Cases worth practising for PhonePe</h2>\n<p>These are practice prompts built on PhonePe&#39;s real business questions, not reported interview questions:</p>\n<ul>\n<li>Most UPI payments earn nothing. Where should PhonePe make money?</li>\n<li>How would you grow merchant QR payments in Tier-3 towns?</li>\n<li>Should PhonePe keep separate apps for new businesses or fold them into one?</li>\n<li>UPI payment success rate dropped for one bank. How do you respond?</li>\n<li>Design an insurance product for first-time buyers on PhonePe.</li>\n</ul>\n<h2>What wins at PhonePe</h2>\n<p>Business judgment at Indian scale. PhonePe processes a huge share of UPI transactions, so tiny percentage changes mean enormous absolute numbers, and reliability is a product feature. Bring cost, revenue and regulation into every answer, and know the competitive picture with Google Pay, Paytm and newer credit-led apps.</p>\n<h2>Product areas worth knowing</h2>\n<p>UPI payments and merchant QR, insurance and wealth products, lending, the Indus Appstore, and the regulatory frame set by the NPCI and RBI.</p>\n<h2>A two-week PhonePe prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Map how PhonePe earns across its products.</p>\n<p><strong>Days 4 to 8.</strong> Daily business and unit economics cases on payments, lending and insurance.</p>\n<p><strong>Days 9 to 11.</strong> Product strategy: UPI wedge, separate apps, competition.</p>\n<p><strong>Days 12 to 14.</strong> A clear story for every job change on your CV, then a mock.</p>\n",
    metaTitle: "PhonePe PM Interview Questions and Prep Guide (2026)",
    metaDescription: "How to prepare for a PhonePe product manager interview: what is publicly known about the process, what PhonePe's PM roles ask for, UPI and fintech cases, and a free study path.",
    keywords: [
      "PhonePe PM interview",
      "PhonePe product manager interview",
      "PhonePe PM interview questions",
      "PhonePe APM interview",
      "PhonePe product manager interview process",
      "UPI product manager interview",
      "fintech product manager interview India",
      "PM interview India"
    ],
    accentColor: "#5F259F",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "Varies",
    focus: [
      "Business judgment",
      "Unit economics",
      "Product strategy",
      "Career story"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-57",
        why: "How PhonePe won UPI. The essential read for any PhonePe interview."
      },
      {
        kind: "compare",
        ref: "phonepe-vs-paytm",
        why: "PhonePe's defining rivalry, side by side."
      },
      {
        kind: "case",
        ref: "cs-55",
        why: "Paytm's super-app journey shows the road PhonePe is now walking with its own apps."
      },
      {
        kind: "case",
        ref: "cs-supermoney-upi-2026",
        why: "New UPI entrants are attacking with credit. Know the competitive pressure."
      },
      {
        kind: "answer",
        ref: "what-is-a-product-wedge",
        why: "UPI was PhonePe's wedge. Strategy questions ask what you build on top of it."
      },
      {
        kind: "answer",
        ref: "bundling-vs-unbundling",
        why: "PhonePe has launched separate apps rather than one super app. Have a view on the choice."
      },
      {
        kind: "answer",
        ref: "what-is-network-effects",
        why: "Payments networks strengthen with every merchant and user."
      },
      {
        kind: "answer",
        ref: "what-is-a-take-rate",
        why: "UPI person-to-person payments earn little. Business questions ask where money comes from."
      }
    ],
    sources: [
      {
        label: "PracHub: PhonePe product manager interview guide",
        url: "https://prachub.com/interview-guide/phonepe-product-manager-interview-guide"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "What is the PhonePe PM interview process?",
        answer: "PhonePe does not publish one, and we found only one recent public candidate report, which did not list rounds. Ask your recruiter for the structure and prepare for both product strategy and a detailed career conversation."
      },
      {
        question: "What does PhonePe look for in product managers?",
        answer: "Its senior PM postings ask for a strong point of view on all aspects of the business and an understanding of cost and revenue implications. Expect to talk about unit economics, not just features."
      },
      {
        question: "What cases should I practise for PhonePe?",
        answer: "How PhonePe makes money when most UPI payments are free, how it competes with Google Pay and Paytm, how to grow merchant payments in smaller towns, and what to build on top of UPI such as insurance, lending or investments."
      },
      {
        question: "Does PhonePe ask about career history?",
        answer: "The one recent candidate report we found said much of the interview covered why the candidate left or stayed at previous companies. Have a clear, honest story for every move on your CV."
      }
    ],
  },
  {
    slug: "paytm-pm-interview",
    company: "Paytm",
    region: "India",
    title: "Paytm PM Interview: Hiring Manager, Business and Engineering Rounds",
    eyebrow: "Paytm product manager interview guide",
    summary: "Paytm's PM process is reported as three to four rounds: a 25 to 30 minute hiring manager screen on your past work and knowledge of Paytm, a business understanding round on strategy and competition, and an engineering understanding round on technical trade-offs, tech debt and the product and software development lifecycle.",
    bodyHtml: "<h2>How the Paytm PM interview process works</h2>\n<p>From public prep guides:</p>\n<table>\n<thead>\n<tr>\n<th>Round</th>\n<th>Length</th>\n<th>What it covers</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Hiring manager</td>\n<td>25 to 30 min</td>\n<td>Eligibility, past work, knowledge of Paytm and the domain</td>\n</tr>\n<tr>\n<td>Business understanding</td>\n<td></td>\n<td>Business plans, competitive landscape, sometimes a problem from another industry</td>\n</tr>\n<tr>\n<td>Engineering understanding</td>\n<td></td>\n<td>Past engineering decisions, tech debt versus features, SDLC and PDLC</td>\n</tr>\n</tbody></table>\n<h2>Paytm PM interview questions to practise</h2>\n<ul>\n<li>Is there a product you love? What makes it special?</li>\n<li>Which of your achievements are you most proud of?</li>\n<li>What could Paytm do better?</li>\n<li>What do you think the future of e-commerce and payments in India looks like?</li>\n<li>Can you measure selection gaps on Flipkart, and how would you close them?</li>\n<li>How do platforms, products and features differ?</li>\n<li>How do you prioritise tech debt, defects and functional improvements?</li>\n</ul>\n<h2>What wins at Paytm</h2>\n<p>A clear-eyed view of the business. Paytm&#39;s history includes leading wallets, losing ground on UPI and handling regulatory action, so interviewers value candidates who can talk about that without either cheerleading or dismissing it. In the engineering round, show that you can protect long-term platform health while still shipping.</p>\n<h2>Product areas worth knowing</h2>\n<p>UPI payments, merchant payments (QR and soundbox devices), Paytm Money and wealth products, lending distribution, bill payments and tickets, and the compliance environment set by the RBI.</p>\n<h2>A two-week Paytm prep plan</h2>\n<p><strong>Days 1 to 3.</strong> Read the study path. Use Paytm, PhonePe and Google Pay for the same payment and compare.</p>\n<p><strong>Days 4 to 8.</strong> Business cases on merchant growth and monetisation.</p>\n<p><strong>Days 9 to 11.</strong> Engineering round prep: a story about a tech debt decision and a platform versus feature trade-off.</p>\n<p><strong>Days 12 to 14.</strong> Hiring manager mock with a crisp &quot;what could Paytm do better&quot; answer.</p>\n",
    metaTitle: "Paytm PM Interview Questions, Rounds and Prep Path (2026)",
    metaDescription: "The Paytm product manager interview process: hiring manager screen, business understanding and engineering understanding rounds, payments and super-app questions with examples, and a free study path.",
    keywords: [
      "Paytm PM interview",
      "Paytm product manager interview",
      "Paytm PM interview questions",
      "Paytm APM interview",
      "Paytm product manager interview process",
      "fintech product manager interview India",
      "payments PM interview India",
      "PM interview India"
    ],
    accentColor: "#00BAF2",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "3 to 4",
    focus: [
      "Business understanding",
      "Engineering understanding",
      "Payments",
      "Prioritisation"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-55",
        why: "Paytm's super-app comeback is the company story interviewers will expect you to know."
      },
      {
        kind: "compare",
        ref: "phonepe-vs-paytm",
        why: "The UPI rivalry that reshaped Paytm."
      },
      {
        kind: "compare",
        ref: "razorpay-vs-paytm",
        why: "Paytm on the merchant side, against a payments infrastructure specialist."
      },
      {
        kind: "case",
        ref: "cs-57",
        why: "PhonePe's UPI strategy explains how Paytm lost its early lead in wallets."
      },
      {
        kind: "answer",
        ref: "bundling-vs-unbundling",
        why: "The super-app question in one concept. Have a view."
      },
      {
        kind: "answer",
        ref: "what-is-platform-risk",
        why: "Paytm learned about regulatory platform risk the hard way. Expect it in strategy discussions."
      },
      {
        kind: "answer",
        ref: "product-technical-debt",
        why: "The engineering round asks how you prioritise tech debt against features."
      },
      {
        kind: "answer",
        ref: "what-is-a-product-roadmap",
        why: "Business and engineering rounds both probe long-term vision and roadmap trade-offs."
      }
    ],
    sources: [
      {
        label: "Prepfully: Paytm product manager interview guide",
        url: "https://prepfully.com/interview-guides/paytm-product-manager"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "How many rounds is the Paytm PM interview?",
        answer: "Public guides describe three to four: a hiring manager round of about 25 to 30 minutes, a business understanding round and an engineering understanding round, with variations by team."
      },
      {
        question: "What is the engineering understanding round at Paytm?",
        answer: "It covers past engineering decisions and why you made them, balancing technical cleanliness against feature growth, and familiarity with the product and software development lifecycles. A reported question asks how you prioritise tech debt, defects and functional improvements."
      },
      {
        question: "What business questions does Paytm ask?",
        answer: "Reported examples include your view on the future of e-commerce and payments in India and a problem from another industry, such as measuring selection gaps on Flipkart."
      },
      {
        question: "What should I know about Paytm before the interview?",
        answer: "Its journey from wallet to super app, the UPI competition with PhonePe and Google Pay, its merchant business (QR codes and soundboxes) and how regulation has shaped its strategy."
      }
    ],
  },
  {
    slug: "zepto-pm-interview",
    company: "Zepto",
    region: "India",
    title: "Zepto PM Interview: SQL Rounds, Product Cases and Questions",
    eyebrow: "Zepto product manager interview guide",
    summary: "Zepto's PM process, as reported by candidates, runs four to five rounds over one to two weeks: a written aptitude test with problem-solving scenarios, a past-experience round with SQL, product case rounds with harder SQL, a case plus experiment design, and a short senior leadership call. Weak SQL is described as a common reason candidates are cut.",
    bodyHtml: "<h2>How the Zepto PM interview process works</h2>\n<p>Zepto does not publish its PM process. This is compiled from candidate reports gathered by a third-party prep site.</p>\n<table>\n<thead>\n<tr>\n<th>Reported round</th>\n<th>What it tests</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Aptitude test</td>\n<td>3 to 4 problem-solving scenarios in about 45 minutes</td>\n</tr>\n<tr>\n<td>Past experience and SQL</td>\n<td>Your product work, plus SQL (window functions, self-joins)</td>\n</tr>\n<tr>\n<td>Product cases and advanced SQL</td>\n<td>Improve a feature, diagnose a metric drop, design a new product</td>\n</tr>\n<tr>\n<td>Case and experiment design</td>\n<td>A/B test design, hypotheses, guardrails, prioritisation</td>\n</tr>\n<tr>\n<td>Senior leadership</td>\n<td>Strategy, culture fit, business outcomes</td>\n</tr>\n</tbody></table>\n<h2>Zepto PM interview questions to practise</h2>\n<ul>\n<li>Explain a drop in feature acceptance rate and how you would diagnose it.</li>\n<li>Case: optimise delivery for a food delivery app.</li>\n<li>Case: friend request acceptance rate dropped on a social app.</li>\n<li>How would you test a new one-tap reorder button?</li>\n<li>Why Zepto over Blinkit?</li>\n<li>How would you take 10-minute delivery to Tier-2 cities?</li>\n</ul>\n<h2>What wins at Zepto</h2>\n<p>Speed with data. Zepto is described as fast-moving and analytics-heavy, and the interview mirrors that: you are expected to write SQL, design clean experiments and reason about dark-store economics quickly. If SQL is rusty, fix it first, because the reports suggest it gates everything else.</p>\n<h2>Product areas worth knowing</h2>\n<p>Ten-minute grocery and essentials, Zepto Cafe, Zepto Pass membership, dark-store operations, and the competition with Blinkit, Swiggy Instamart, BigBasket and Flipkart Minutes.</p>\n<h2>A two-week Zepto prep plan</h2>\n<p><strong>Days 1 to 4.</strong> SQL every day: joins, window functions, self-joins, cohort queries.</p>\n<p><strong>Days 5 to 8.</strong> Read the study path. Daily metric drop cases on quick commerce.</p>\n<p><strong>Days 9 to 11.</strong> Experiment design drills with primary and guardrail metrics.</p>\n<p><strong>Days 12 to 14.</strong> A sharp &quot;why Zepto&quot; answer and a Tier-2 expansion plan, then a mock.</p>\n",
    metaTitle: "Zepto PM Interview Questions, SQL Rounds and Process (2026)",
    metaDescription: "The Zepto product manager interview from candidate reports: aptitude test, SQL rounds, product cases, experiment design and the leadership round, with real questions and a free study path.",
    keywords: [
      "Zepto PM interview",
      "Zepto product manager interview",
      "Zepto PM interview questions",
      "Zepto APM interview",
      "Zepto SQL interview",
      "Zepto product manager interview process",
      "quick commerce PM interview",
      "PM interview India"
    ],
    accentColor: "#5A189A",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "4 to 5",
    focus: [
      "SQL and analytics",
      "Product cases",
      "Experiment design",
      "Quick commerce"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-84",
        why: "Zepto's ten-minute grocery model. Know it inside out."
      },
      {
        kind: "compare",
        ref: "zepto-vs-blinkit",
        why: "The leadership round asks why Zepto over Blinkit. This gives you both sides."
      },
      {
        kind: "compare",
        ref: "zepto-vs-dunzo",
        why: "Why Zepto scaled where Dunzo struggled."
      },
      {
        kind: "case",
        ref: "cs-85",
        why: "Dunzo's collapse is the case study in hyperlocal unit economics."
      },
      {
        kind: "case",
        ref: "cs-56",
        why: "Swiggy Instamart is the other major rival."
      },
      {
        kind: "answer",
        ref: "what-is-ab-testing",
        why: "One round focuses on experiment design. Know hypotheses, sample size and pitfalls."
      },
      {
        kind: "answer",
        ref: "what-is-a-guardrail-metric",
        why: "Zepto interviewers look for guardrail metrics in experiment answers."
      },
      {
        kind: "answer",
        ref: "what-is-cohort-analysis",
        why: "SQL and analytics questions often come back to cohorts and retention."
      },
      {
        kind: "answer",
        ref: "what-is-churn-rate",
        why: "Repeat orders decide quick commerce economics."
      }
    ],
    sources: [
      {
        label: "Institute of Product Leadership: Zepto PM interview questions (compiled from candidate reports)",
        url: "https://www.productleadership.com/zepto-product-manager-interview-questions/"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "Does Zepto test SQL in PM interviews?",
        answer: "Yes, heavily, according to candidate reports. SQL appears in at least two rounds, with window functions and self-joins mentioned specifically, and weak SQL is described as a common reason candidates are eliminated."
      },
      {
        question: "How many rounds is the Zepto PM interview?",
        answer: "Candidate reports describe four to five rounds over one to two weeks: an aptitude test, a past-experience and SQL round, product cases with advanced SQL, a case with experiment design, and a senior leadership round."
      },
      {
        question: "What is the Zepto aptitude test?",
        answer: "A written test of three or four problem-solving scenarios in about 45 minutes, reported at the start of the process."
      },
      {
        question: "What does the Zepto leadership round ask?",
        answer: "A short call with an org head or VP of product on strategy, culture fit and business outcomes. Reported questions include why Zepto over Blinkit and how you would expand 10-minute delivery to Tier-2 cities."
      }
    ],
  },
  {
    slug: "meesho-pm-interview",
    company: "Meesho",
    region: "India",
    title: "Meesho PM Interview: SQL Assessment, Product Round and APM Questions",
    eyebrow: "Meesho product manager and APM interview guide",
    summary: "Meesho does not publish its PM process. A reported APM loop ran three rounds: an online SQL assessment, a live SQL session with an interviewer, and a product round combining product sense (a favourite product and why it grew) with a root-cause case on falling orders. SQL and structured diagnosis carry real weight.",
    bodyHtml: "<h2>How the Meesho PM interview process works</h2>\n<p>Meesho does not publish its PM process. The table below follows one detailed APM candidate report; other loops may differ.</p>\n<table>\n<thead>\n<tr>\n<th>Reported round</th>\n<th>What it tests</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Online SQL assessment</td>\n<td>Basic SQL</td>\n</tr>\n<tr>\n<td>Live SQL session</td>\n<td>Writing and optimising a query with joins and aggregations, under time pressure</td>\n</tr>\n<tr>\n<td>Product round</td>\n<td>Product sense on a favourite product, plus a root-cause case</td>\n</tr>\n</tbody></table>\n<h2>Meesho PM interview questions to practise</h2>\n<ul>\n<li>What is your favourite product, and how did it grow past its biggest rival?</li>\n<li>Orders on a food delivery app are declining. Structure a root-cause analysis.</li>\n<li>Write a query that finds the top sellers by repeat buyers last month.</li>\n<li>How would you increase first orders from a new town?</li>\n<li>How would you help a first-time seller list their first product?</li>\n</ul>\n<p>The first two come from the candidate report; the rest are our practice prompts on Meesho&#39;s real problems.</p>\n<h2>What wins at Meesho</h2>\n<p>Empathy for Bharat users and fluency with data. Meesho&#39;s buyers are value-conscious and often new to online shopping, and its sellers are small businesses. Answers that assume a metro shopper or a large brand miss the point. Pair that with clean SQL and a structured way of breaking down metric drops by segment, geography, category and funnel step.</p>\n<h2>Product areas worth knowing</h2>\n<p>The marketplace and recommendations, seller onboarding and zero-commission economics, logistics through Valmo, regional language support, and the shift from reseller-led to direct buyer growth.</p>\n<h2>A two-week Meesho prep plan</h2>\n<p><strong>Days 1 to 4.</strong> SQL daily: joins, group by, window functions, query optimisation.</p>\n<p><strong>Days 5 to 8.</strong> Read the study path. Practise one root-cause case a day.</p>\n<p><strong>Days 9 to 11.</strong> Product sense on a product you love, told three ways in two, five and ten minutes.</p>\n<p><strong>Days 12 to 14.</strong> Use Meesho as a buyer and seller, then run a mock product round.</p>\n",
    metaTitle: "Meesho PM Interview Questions, APM Rounds and SQL (2026)",
    metaDescription: "The Meesho product manager and APM interview from candidate reports: SQL assessment, live SQL, product sense and root-cause cases, social commerce context and a free study path.",
    keywords: [
      "Meesho PM interview",
      "Meesho product manager interview",
      "Meesho APM interview",
      "Meesho PM interview questions",
      "Meesho associate product manager",
      "Meesho SQL interview",
      "Meesho product manager interview process",
      "ecommerce PM interview India",
      "PM interview India"
    ],
    accentColor: "#9F2089",
    roles: [
      "APM",
      "PM",
      "Senior PM"
    ],
    rounds: "3 to 5",
    focus: [
      "SQL",
      "Root-cause analysis",
      "Product sense",
      "Bharat users"
    ],
    studyPath: [
      {
        kind: "case",
        ref: "cs-60",
        why: "How Meesho grew through social commerce and resellers. The company story you must know."
      },
      {
        kind: "compare",
        ref: "meesho-vs-walmart",
        why: "Meesho's low-cost model against big-box retail logic."
      },
      {
        kind: "case",
        ref: "cs-172",
        why: "Khatabook built for small merchants in Bharat, the same users Meesho serves."
      },
      {
        kind: "case",
        ref: "cs-10",
        why: "A reported Meesho product round asked how Instagram grew past Facebook. Know the story."
      },
      {
        kind: "answer",
        ref: "what-is-a-two-sided-marketplace",
        why: "Meesho balances small sellers and price-sensitive buyers."
      },
      {
        kind: "answer",
        ref: "what-is-a-growth-loop",
        why: "Reseller sharing on WhatsApp was a growth loop. Understand why it worked."
      },
      {
        kind: "answer",
        ref: "what-is-network-effects",
        why: "A reported question explored network effects in a product the candidate loved."
      },
      {
        kind: "answer",
        ref: "what-is-cohort-analysis",
        why: "SQL rounds and order-drop cases both lean on cohort thinking."
      }
    ],
    sources: [
      {
        label: "PracHub: Meesho APM interview experience",
        url: "https://prachub.com/interview-experiences/meesho-associate-product-manager-apm-interview-in-three-associate-product-manager-rounds-13085"
      }
    ],
    updatedAt: "2026-12-27",
    faqs: [
      {
        question: "Does Meesho test SQL for PM and APM roles?",
        answer: "In the reported APM loop, yes: an online SQL assessment followed by a live session where the candidate wrote and optimised a query using joins and aggregations under time pressure."
      },
      {
        question: "What is the Meesho product round like?",
        answer: "In the reported loop it combined product sense (a favourite product and how it grew, covering network effects, differentiation and user psychology) with a case on diagnosing declining orders. The interviewer cared more about the approach than a single right answer."
      },
      {
        question: "How many rounds is the Meesho APM interview?",
        answer: "The one detailed report we found described three rounds: an online SQL test, a live SQL round and a product round, spread over a few weeks. Experienced PM loops are likely longer, so confirm with your recruiter."
      },
      {
        question: "What should I know about Meesho before the interview?",
        answer: "Its zero-commission model for sellers, its focus on value-conscious shoppers in smaller towns, its roots in social reselling, and how it competes with Flipkart's Shopsy and Amazon."
      }
    ],
  },
];

export const isPrepPublished = (p: InterviewPrep, now: Date = new Date()): boolean =>
  !p.publishedAt || new Date(p.publishedAt) <= now;

export const publishedPreps = (now: Date = new Date()): InterviewPrep[] =>
  interviewPreps.filter((p) => isPrepPublished(p, now));

export const getPrepBySlug = (slug: string): InterviewPrep | undefined => {
  const p = interviewPreps.find((x) => x.slug === slug);
  return p && isPrepPublished(p) ? p : undefined;
};

export const PREP_LAST_UPDATED = "2026-12-27";
