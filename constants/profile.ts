/**
 * The professional record — the single source of truth for every fact about
 * Sai Komal that appears on this site: identity, positioning, availability,
 * contact details, employment dates, headline numbers and capabilities.
 *
 * Sources: the Nov 2026 résumé for dates, employers and the Kudra 20% / 30%
 * figures; Sai's written confirmation (Dec 2026) for the current titles
 * (ONDL — Product Owner, Onliest — AI Product Manager), the Kudra deployment
 * (live, multiple clients, 250+ vehicles tracked), the vehicle-tracking
 * rollout, location and US-time overlap. Nothing in this file is rounded up,
 * inferred or invented. If a fact changes, change it here; every page,
 * timeline, card, metadata block and JSON-LD graph reads from this module, so
 * there is no second copy to forget.
 *
 * Dates are stored as structured year/month values rather than display
 * strings, so a layout can format them however it needs (long on the
 * experience list, short on a mobile chip) without anyone retyping a date.
 */

/* ------------------------------------------------------------------ *
 * Identity and positioning
 * ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Sai Komal",
  legalName: "Chunduri Sai Komal",
  /** The target role, as a recruiter should read it first. */
  designation: "Product Manager | AI & Platform Products",
  /** The short title used in the hero, page titles, footer and metadata. */
  title: "Product Manager · AI & Platform",
  /** Plain form of the title, for metadata and structured data. */
  jobTitle: "Product Manager, AI & Platform Products",
  intro:
    "I take products from an operational problem to a live workflow — Kudra, a fleet platform now tracking 250+ vehicles across multiple clients — and write the requirements behind AI systems like REX. A background in UX, front-end engineering and SQL means I work directly with customers and with engineers.",
  /**
   * The professional summary. "2+ years" is the continuous run of product
   * roles — ONDL from November 2024, then Onliest from May 2026 — counted
   * once, with no overlap double-counted. The five-year figure is software,
   * data and product work together since July 2021.
   */
  summary:
    "Product Manager for AI and platform products, with 2+ years in product roles: Product Owner for Kudra, a B2B fleet and trip-management platform now live with multiple clients, and AI Product Manager at Onliest, owning the business requirements for REX, an agentic AI recommendation engine. 5 years across software, data and product work, with a hands-on UX, SQL and front-end engineering background.",
  location: "Visakhapatnam, India",
  /**
   * Where and how Sai can work — confirmed by Sai. No relocation is offered
   * and no fixed number of overlap hours is stated, deliberately.
   */
  availability: {
    base: "Based in Visakhapatnam (Vizag), India",
    workModel: "Open to in-office opportunities in Vizag and remote opportunities",
    overlap: "Flexible hours for US-time overlap",
    /** One line for the hero and the contact slide. */
    short: "Vizag, India · In-office in Vizag or remote · US-time overlap",
  },
  education: {
    degree: "B.Tech in Mechanical Engineering",
    school: "Vellore Institute of Technology",
    period: "2017 – 2021",
  },
  /** Shown under the hero headline — what the work is, not the tools. */
  strengths: ["Discovery", "Requirements", "AI products", "B2B SaaS", "UX & engineering"],
} as const;

/** "Based in Visakhapatnam (Vizag), India. Open to … . Flexible hours …." */
export const AVAILABILITY_SENTENCE = `${PROFILE.availability.base}. ${PROFILE.availability.workModel}, with flexible hours for US-time overlap.`;

/* ------------------------------------------------------------------ *
 * Contact — from the résumé header.
 * ------------------------------------------------------------------ */

export const CONTACT = {
  email: "chundurisk1999@gmail.com",
  phoneDisplay: "+91 9505455999",
  phoneHref: "tel:+919505455999",
  portfolio: "https://chsaikomal.site",
  linkedin: "https://www.linkedin.com/in/chsk1999",
  linkedinDisplay: "linkedin.com/in/chsk1999",
  github: "https://github.com/kasai22",
  /**
   * The downloadable résumé. Hidden (`null`) until Sai supplies the Product
   * Manager edition: the only PDF on file (`public/SaiKomal_Resume.pdf`, Nov
   * 2026) is headed "Product Designer | UX Engineer | Front-end Development"
   * and contradicts the rest of the site. Every Résumé link on the site
   * renders only when this is set, so restoring it is a one-line change:
   *
   *   resume: { href: "/SaiKomal_Resume.pdf", fileName: "SaiKomal_Resume.pdf" },
   */
  resume: null as { href: string; fileName: string } | null,
} as const;

export type SocialPlatform = "github" | "linkedin" | "x" | "discord" | "slack";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
}

/**
 * Profiles, ordered for a hiring reader: LinkedIn first, then the code.
 * Discord and a private Slack workspace link used to sit here; neither is on
 * the résumé and the Slack link only resolves for members, so they are gone.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: CONTACT.linkedin, platform: "linkedin" },
  { label: "GitHub", href: CONTACT.github, platform: "github" },
  { label: "X", href: "https://x.com/SaiKomal4", platform: "x" },
];

/* ------------------------------------------------------------------ *
 * Employment — exact résumé dates.
 * ------------------------------------------------------------------ */

export interface YearMonth {
  year: number;
  /** 1–12 */
  month: number;
}

export interface Employment {
  id: "onliest" | "ondl" | "sweya" | "oracle";
  company: string;
  role: string;
  location: string;
  start: YearMonth;
  /** `null` means the role is current. */
  end: YearMonth | null;
  /** What the role produced. Each line is a résumé point, lightly edited. */
  summary: string[];
  /** The themes the role is evidence of. Rendered as quiet tags. */
  focus: string[];
}

export const EXPERIENCE: Employment[] = [
  {
    id: "onliest",
    company: "Onliest",
    role: "AI Product Manager",
    location: "Visakhapatnam, India",
    start: { year: 2026, month: 5 },
    end: null,
    summary: [
      "Own the Business Requirements Document for REX, an AI recommendation and product-design engine, and translate it into the conversational, guided-wizard and try-on product flows.",
      "Specified the AI product requirements in the BRD — agent orchestration, tiered LLM routing by customer tier, per-product-line scoring and hallucination guardrails — working with the CTO, the AI/ML lead and the GenAI/RAG lead.",
      "Defined how the product behaves when the AI is uncertain or fails: low-confidence, no-result, cold-start, loading, empty and recovery behaviour.",
      "Shaped role-based workflows for Onliest HR Admin and reusable patterns across the Marketplace, HR Admin and Revenue products.",
    ],
    focus: ["AI product requirements", "BRD ownership", "LLM routing & guardrails", "Human-AI interaction"],
  },
  {
    id: "ondl",
    company: "ONDL",
    role: "Product Owner",
    location: "Visakhapatnam, India",
    start: { year: 2024, month: 11 },
    end: { year: 2026, month: 5 },
    summary: [
      "Owned product and UX workflows for Kudra, a B2B fleet and trip-management platform: trip planning, driver assignment, vehicle allocation, fuel tracking and monitoring.",
      "Ran field research with drivers, dispatchers and fleet supervisors to understand how trips were planned and coordinated over the phone.",
      "Replaced manual trip planning with a digital trip-planning workflow, and improved driver–fleet manager coordination through in-vehicle tracking devices and a centralised tracking dashboard.",
      "Live with multiple clients — 250+ vehicles tracked through the dashboard. Workflow consolidation reduced trip-creation effort by 20% and manual operational effort by 30%.",
    ],
    focus: ["B2B SaaS platform", "Product ownership", "Field research", "Live deployment"],
  },
  {
    id: "sweya",
    company: "Sweya Infotech",
    role: "UX Designer",
    location: "Visakhapatnam, India",
    start: { year: 2022, month: 10 },
    end: { year: 2024, month: 11 },
    summary: [
      "Took enterprise products from research and information architecture through user flows, wireframes, prototypes and high-fidelity interfaces.",
      "Ran interviews, usability tests and stakeholder workshops — including the stakeholder research that reframed the Hindustan Shipyard redesign.",
      "Created reusable components and design-system patterns.",
    ],
    focus: ["Enterprise UX", "User research", "Stakeholder workshops", "Design systems"],
  },
  {
    id: "oracle",
    company: "Oracle",
    role: "SQL Developer",
    location: "Hyderabad, India",
    start: { year: 2021, month: 7 },
    end: { year: 2022, month: 9 },
    summary: [
      "Built enterprise data-integration and reporting solutions, working with SQL, APIs, business workflows and data dependencies.",
      "Developed internal reporting tools that improved access to business data and supported enterprise workflows.",
    ],
    focus: ["SQL", "APIs", "Data workflows", "Reporting"],
  },
];

const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "November 2024" or, with `short`, "Nov 2024". */
export function formatYearMonth(value: YearMonth, short = false): string {
  const name = MONTHS_LONG[value.month - 1] ?? String(value.month);
  return `${short ? name.slice(0, 3) : name} ${value.year}`;
}

/** "November 2024 – May 2026", "May 2026 – Present". */
export function formatPeriod(role: Pick<Employment, "start" | "end">, short = false): string {
  const end = role.end ? formatYearMonth(role.end, short) : "Present";
  return `${formatYearMonth(role.start, short)} – ${end}`;
}

/** Machine-readable form for `<time dateTime>` and JSON-LD. */
export function isoYearMonth(value: YearMonth): string {
  return `${value.year}-${String(value.month).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ *
 * Headline numbers — verified, and the only ones the home page shows.
 * ------------------------------------------------------------------ */

export const CAREER_YEARS = {
  /** Software, data and product work together — since July 2021. */
  overall: "5",
  /**
   * Product roles only: ONDL (Product Owner, from November 2024) and Onliest
   * (AI Product Manager, from May 2026) — one continuous run, counted once.
   */
  product: "2+",
} as const;

/**
 * Kudra's live deployment, as confirmed by Sai: in production with multiple
 * clients, 250+ vehicles tracked through the dashboard. No client names,
 * client count or adoption rate are on record, so none are given.
 */
export const KUDRA_DEPLOYMENT = {
  value: "250+",
  label: "Vehicles tracked live, across multiple clients",
} as const;

/**
 * Kudra's two reported outcomes, from the résumé. Their measurement method is
 * not on record, so no page describes one. Awaiting Sai's final verification.
 */
export const KUDRA_OUTCOMES = [
  { value: "20%", label: "Less trip-creation effort" },
  { value: "30%", label: "Less manual operational effort" },
] as const;

/**
 * The figures the home page leads with — every one either a résumé fact, a
 * fact Sai has confirmed, or a count of what is on this site.
 */
export const HOME_METRICS = {
  product: { value: CAREER_YEARS.product, label: "Years in product roles" },
  overall: { value: CAREER_YEARS.overall, label: "Years across software, data & product" },
  vehicles: { value: KUDRA_DEPLOYMENT.value, label: "Vehicles tracked live — Kudra" },
  trip: { value: KUDRA_OUTCOMES[0].value, label: "Less trip-creation effort — Kudra" },
  ops: { value: KUDRA_OUTCOMES[1].value, label: "Less manual operational effort — Kudra" },
} as const;

/* ------------------------------------------------------------------ *
 * Capabilities — what the work above is evidence of.
 * ------------------------------------------------------------------ */

export interface CapabilityGroup {
  id: string;
  title: string;
  /** One line on what it is used for, not an adjective. */
  description: string;
  items: string[];
}

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: "product",
    title: "Product management",
    description: "From an operational problem to a live workflow — evidenced in the Kudra and REX case studies.",
    items: [
      "Customer & field research",
      "Workflow analysis",
      "Requirements & BRDs",
      "Product decisions & trade-offs",
      "Engineering & stakeholder collaboration",
      "Jira · Notion · Miro",
    ],
  },
  {
    id: "ai-product",
    title: "AI product thinking",
    description: "What an AI product has to guarantee before it reaches a customer — specified in the REX BRD.",
    items: [
      "Agent orchestration",
      "Tiered LLM routing",
      "RAG & GenAI concepts",
      "Scoring & confidence",
      "Hallucination guardrails",
      "Fallback & recovery behaviour",
    ],
  },
  {
    id: "frontend",
    title: "Front-end engineering",
    description: "Component-based interfaces in a maintainable structure, responsive by default.",
    items: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Tailwind CSS",
      "Responsive implementation",
    ],
  },
  {
    id: "data",
    title: "SQL & data",
    description: "The data side of a product — queries, reporting and the dependencies between them.",
    items: ["SQL", "PostgreSQL", "Reporting workflows", "Data dependencies"],
  },
  {
    id: "integration",
    title: "APIs & backend integration",
    description: "Wiring an interface to real services, and designing for what they return.",
    items: [
      "REST APIs",
      "Route handlers & server actions",
      "Supabase (Auth, Postgres, Storage)",
      "Headless CMS",
      "Data-driven UI",
      "Deployment on Vercel",
    ],
  },
  {
    id: "ai",
    title: "AI-assisted development",
    description: "AI speeds up implementation; understanding, review and validation stay with me.",
    items: [
      "Claude",
      "ChatGPT",
      "Structured prompting",
      "Prompt-led coding",
      "Code understanding",
      "Debugging & troubleshooting",
      "Reviewing AI output",
    ],
  },
  {
    id: "design",
    title: "UX & product design",
    description: "Enterprise UX — from research to flows and a system other people can build on.",
    items: [
      "Figma (Variables, Components, Variants)",
      "Design systems",
      "Interaction design",
      "Information architecture",
      "Usability testing",
      "Data-heavy interfaces",
      "WCAG AA accessibility",
    ],
  },
];

/**
 * How AI fits into the work. Stated once, plainly, because the
 * distinction matters to anyone hiring for it.
 */
export const AI_PRACTICE = {
  title: "How I use AI in my work",
  points: [
    {
      label: "Frame",
      detail:
        "I write the requirements, constraints and acceptance criteria first, so the prompt describes a product decision rather than a guess.",
    },
    {
      label: "Generate",
      detail:
        "Claude and ChatGPT accelerate research, first drafts of documents, and implementation — scaffolding, boilerplate, and first drafts of components and queries.",
    },
    {
      label: "Review",
      detail:
        "I read and understand what comes back, adapt it to the codebase's conventions, and reject what does not hold up.",
    },
    {
      label: "Validate",
      detail:
        "I integrate the change, debug it, and verify it works — in the browser, against real data, and in the production build.",
    },
  ],
} as const;
