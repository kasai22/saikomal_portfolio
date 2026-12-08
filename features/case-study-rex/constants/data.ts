import type {
  MetaItem,
  TeamToolItem,
  ProblemPoint,
  SolutionPillar,
  KeyFeature,
  HighFidelityScreen,
  OutcomeMetric,
  AgentRole,
  ProductDecision,
} from "@/features/case-study-rex/types";
import { getUxProject } from "@/constants/projects";

/*
 * REX, told as an AI product-management case study. Everything here comes
 * from the existing case study and the BRD it documents. REX is pre-launch:
 * nothing on this page claims production deployment, adoption, revenue or
 * model performance, and the figures in `OUTCOME_METRICS` are requirements
 * written into the BRD — not results.
 */

const PROJECT = getUxProject("rex");

/** Stated once, conservatively, and repeated nowhere in stronger terms. */
export const IMPLEMENTATION_STATUS = "Pre-launch";

export const HERO_TAGLINE =
  "REX is the AI stylist and recommendation engine for Onliest, a luxury fashion platform. I own its Business Requirements Document — the product rules, AI requirements and guardrails that turn a multi-agent system into recommendations a customer can trust.";

export const HERO_META: MetaItem[] = [
  { label: "Role", value: PROJECT.role },
  { label: "Status", value: IMPLEMENTATION_STATUS },
  { label: "Owned", value: "The BRD" },
  { label: "Year", value: "2026" },
];

export const HERO_TAGS = [
  "BRD → Product",
  "Agentic Architecture",
  "Tiered LLM Routing",
  "RAG / GenAI",
  "Hallucination Guardrails",
  "Confidence & Fallbacks",
  "Conversational AI",
  "Personalization",
];

export const TEAM_TOOLS: TeamToolItem[] = [
  { label: "Tools", value: "Figma · Notion · Claude AI · Jira" },
  {
    label: "Collaborators",
    value: "AI Product Manager (me) · CTO · AI/ML Lead · GenAI/RAG Lead · Fashion Curator · Security Lead",
  },
  {
    label: "Deliverables",
    value: "Business Requirements Document · AI requirements & guardrails · Conversational & Wizard flows · Admin Governance Model · Design System",
  },
];

export const OVERVIEW_INTRO =
  "Onliest REX is the AI recommendation, personalization, and product-design engine for Onliest.ai — a luxury fashion platform. Rather than behaving like a generic e-commerce recommender, REX is built to act as a personal AI stylist: understanding a customer's body, occasion, taste, and budget well enough to design a saree or blouse with them, not just for them.";

export const OVERVIEW_POINTS = [
  {
    label: "What I owned",
    value:
      "The Business Requirements Document, end to end — and translating it into the conversational, wizard and try-on product flows shown here.",
  },
  {
    label: "Who I worked with",
    value:
      "The CTO, the AI/ML lead and the GenAI/RAG lead on how the system works, alongside a fashion curator and a security lead.",
  },
  {
    label: "What the product had to achieve",
    value:
      "Recommendations that feel like a stylist's judgement, never state anything untrue about a product, admit uncertainty — and stay under the business's control rather than in code.",
  },
];

/** Why AI is the right tool here — and where the product deliberately does without it. */
export const WHY_AI = {
  intro:
    "Filtering and search can narrow a catalogue; they cannot judge what suits a person. The problem REX solves is judgement under ambiguity — exactly where AI earns its cost, and exactly where it can do damage if it is confidently wrong.",
  reasons: [
    {
      title: "The input is ambiguous",
      desc: "“A saree for a birthday party in Miami around 8pm” has no keyword. Understanding intent, occasion and context is a language problem.",
    },
    {
      title: "Inspiration arrives as images",
      desc: "Pinterest boards and wedding photos have to be read for colour, motif, fabric and embroidery before anything can be recommended.",
    },
    {
      title: "Suitability is multi-dimensional",
      desc: "Body, skin tone, occasion, budget and culture interact differently for a saree, a blouse and jewellery — a scoring problem, not a filter.",
    },
  ],
  boundaries: [
    "Guests get rule-based results, not an LLM — AI cost is spent where it is valued.",
    "Every product, price, inventory and delivery claim is checked against real data, never generated.",
    "Weights, thresholds and prompts live in Admin configuration, so the business — not the model — decides.",
  ],
};

export const PROBLEM_INTRO =
  "Premium fashion customers often need guidance beyond simple filtering. They may not know what design suits their body, skin tone, occasion, or budget — and existing platforms respond with endless catalogs instead of understanding. Onliest needed an AI system that could ask the right questions, reason over trust-sensitive data, and still feel like luxury, not automation.";

export const PROBLEM_POINTS: ProblemPoint[] = [
  {
    title: "Decision Paralysis",
    desc:
      "Browsing thousands of sarees with no reliable way to know what suits your body, skin tone, occasion or cultural context. Customers default to endless scrolling.",
  },
  {
    title: "One-Size-Fits-All Recommenders",
    desc:
      "Generic e-commerce logic treats a saree, a blouse and jewellery the same way, ignoring that fit, drape and occasion rules differ per product line.",
  },
  {
    title: "Inspiration Without Translation",
    desc:
      "Customers save Pinterest boards and wedding photos, but have no way to turn “I like this” into a manufacturable design without a human stylist.",
  },
  {
    title: "Trust & Hallucination Risk",
    desc:
      "An AI stylist that invents availability, price or delivery destroys trust instantly — and bridal timing is non-negotiable.",
  },
];

export const SOLUTION_INTRO =
  "REX addresses this with a tiered, agentic architecture: a conversational and guided-wizard front end backed by independent per-product-line scoring, tiered LLM routing, and hallucination guardrails — all configurable from a single Admin layer instead of buried in code.";

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    icon: "💬",
    title: "Conversational + Guided Wizard",
    desc:
      "Free chat, voice or an uploaded image, or a structured 14-step wizard — two entry points into the same engine.",
  },
  {
    icon: "🧩",
    title: "Product-Line Independent Scoring",
    desc:
      "Each category carries its own weights, fit rules and penalties, so a blouse's neckline scoring never distorts a saree's drape.",
  },
  {
    icon: "🕸️",
    title: "Hierarchical Agent Orchestration",
    desc:
      "An orchestrator routes work to specialist agents through MCP-style tools. No agent reaches the customer directly.",
  },
  {
    icon: "🎚️",
    title: "Tiered, Cost-Aware LLM Routing",
    desc:
      "Guests get rule-based results, unpaid users route to Llama, paid members to OpenAI — configurable by Admin, not hardcoded.",
  },
  {
    icon: "🛡️",
    title: "Hallucination Guardrails",
    desc:
      "Every product, price, inventory and delivery claim is validated against the catalogue before display.",
  },
];

export const KEY_FEATURES: KeyFeature[] = [
  {
    title: "Interactive Stylist Chat",
    tag: "Conversational Mode",
    desc: "A live conversation with REX — via text or voice — where customers describe an occasion ('a saree for a birthday party in Miami around 8pm') and REX responds with a curated design plus a live Match Score.",
  },
  {
    title: "Guided Design Wizard",
    tag: "Structured Mode",
    desc: "A 14-step guided flow (fabric → border → pallu → blouse → fasteners) for customers who'd rather build their look step-by-step, with progress tracked and a live preview updating alongside every choice.",
  },
  {
    title: "Upload Your Inspiration",
    tag: "Image Understanding",
    desc: "Customers upload up to five inspiration images — Pinterest boards, wedding photos, celebrity looks — and REX extracts color, motif, fabric, and embroidery signals to recommend a similar, Onliest-suitable (not copied) design.",
  },
  {
    title: "Live Virtual Try-On",
    tag: "Fit Confidence",
    desc: "Recommendations render on a mannequin scaled to the customer's real proportions, with the Match Score panel breaking down Confidence, Color Harmony, Occasion Match, and Preference Match in one glance.",
  },
  {
    title: "Explore Curated Collections",
    tag: "Discovery Mode",
    desc: "For customers who want to browse rather than converse, curated designer collections are ranked by REX against the same fit, palette, and occasion profile — with full filtering by material, occasion, price, and color.",
  },
  {
    title: "Design Studio Handoff",
    tag: "Refinement",
    desc: "Any design — from chat, Wizard, or Explore — can be sent to Design Studio, where borders, drape, palette, and motifs remain fully editable until it's no longer REX's suggestion, but the customer's own design.",
  },
];

export const HIGH_FIDELITY_CAPTION =
  "Five core surfaces of the REX experience — from open conversation to structured design to discovery.";

export const HIGH_FIDELITY_SCREENS: HighFidelityScreen[] = [
  {
    screen: "Interactive Stylist Chat",
    image: "/rex/screen-1.svg",
    tag: "Conversational Mode",
    decision:
      "Voice input, live transcript, and a stylist avatar sit alongside the generated design and a real-time Match Score — so the conversation and the recommendation are never more than a glance apart.",
  },
  {
    screen: "Guided Design Wizard",
    image: "/rex/screen-2.svg",
    tag: "Structured Mode · Step 14 of 14",
    decision:
      "A persistent step tracker and progress bar give customers who prefer control a transparent, undo-able path — while the same Match Score panel keeps both modes consistent.",
  },
  {
    screen: "Upload Your Inspiration",
    image: "/rex/screen-3.svg",
    tag: "Image Understanding",
    decision:
      "Drag-and-drop upload with format guidance (JPG/PNG/SVG/TIFF, 25MB max) sits next to REX's own conversational suggestion — reinforcing that upload is one of several ways in, not the only one.",
  },
  {
    screen: "Explore Curated Collections",
    image: "/rex/screen-4.svg",
    tag: "Discovery Mode",
    decision:
      "Filterable, ranked collections give browsing customers the same scored personalization as the chat and Wizard flows, closing the loop between passive discovery and active design.",
  },
  {
    screen: "REX Landing & Onboarding",
    image: "/rex/screen-5.svg",
    tag: "Entry Point",
    decision:
      "Four clear entry paths — Design Saree, Design Blouse, Just Exploring, Upload Inspiration — replace a single generic search bar, reducing the 'blank page' problem of a first-time AI stylist session.",
  },
];

export const AGENT_ROLES: AgentRole[] = [
  { agent: "Orchestrator Agent", role: "Controls the overall flow and merges specialist agent outputs before anything reaches the customer." },
  { agent: "Preference Discovery Agent", role: "Asks only the minimal, adaptive questions needed when data is missing or confidence is low." },
  { agent: "Image Understanding Agent", role: "Extracts color, motif, fabric, and embroidery signals from uploaded inspiration images." },
  { agent: "Scoring Agent", role: "Calculates the Match Score, penalties, and confidence shown in the Live Virtual Try-On panel." },
  { agent: "Hallucination Guardrail Agent", role: "Validates every claim against catalog, inventory, pricing, and delivery data before display." },
  { agent: "Design Generation Agent", role: "Produces the design candidates that populate directly into Design Studio for refinement." },
];

/**
 * The decisions that cost something. Each is documented in the BRD-derived
 * content above; the trade-off column states what was given up for it.
 */
export const PRODUCT_DECISIONS: ProductDecision[] = [
  {
    decision: "Tier the LLM by customer, and configure it in Admin",
    why: "Model cost scales with every conversation; value does not scale evenly across guests, registered users and paying members.",
    tradeoff: "Rule-based results for guests, Llama for unpaid users, OpenAI for paid members — quality where it is paid for, at the price of maintaining three paths.",
  },
  {
    decision: "Validate every claim before display",
    why: "An AI stylist that invents availability, price or delivery destroys trust instantly — and bridal timing is non-negotiable.",
    tradeoff: "A Hallucination Guardrail Agent checks catalogue, inventory, pricing and delivery data on every response — an extra step in every answer, accepted for correctness.",
  },
  {
    decision: "Score each product line independently",
    why: "Fit, drape and occasion rules differ between a saree and a blouse; one shared model would let one distort the other.",
    tradeoff: "Separate weights, fit rules and penalties per category — more configuration to govern, in exchange for recommendations that respect each product.",
  },
  {
    decision: "Ask, don't guess, when confidence is low",
    why: "Customers forgive a clarifying question far more readily than a confidently wrong recommendation.",
    tradeoff: "A Preference Discovery Agent adds a short, adaptive question — a little friction in place of a wrong answer.",
  },
  {
    decision: "Show the score, broken down",
    why: "An opaque ranking reads as arbitrary on a high-value purchase.",
    tradeoff: "Match, Confidence, Color Harmony, Occasion and Preference shown individually — more on screen, but a decision the customer can reason about.",
  },
  {
    decision: "Keep the algorithm behind an access boundary",
    why: "Scoring formulas and weights are proprietary.",
    tradeoff: "Visible only to the CEO or a delegated Product Controller, enforced through field-level encryption and RBAC — less convenient to tune, by design.",
  },
];

/** Requirements written into the BRD. Specifications, not measured results. */
export const OUTCOME_METRICS: OutcomeMetric[] = [
  { metric: "5 → 25", label: "Recommendation batch scaling", desc: "Initial batch of 5 designs, 4 more per 'More' click, scaling up to an Admin-configurable maximum by loyalty tier." },
  { metric: "8", label: "Scoring parameters per design", desc: "Overall Match, Confidence, Color Harmony, Occasion Match, and Preference Match are all surfaced individually, not collapsed into one opaque number." },
  { metric: "2", label: "Tiered LLM routing paths", desc: "Llama for unpaid registered users, OpenAI for paid and Platinum members — with a future Onliest-owned domain-specific LLM planned for Phase 2." },
  { metric: "10", label: "Languages in initial scope", desc: "English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Gujarati, Bengali, and Odiya — configurable through Admin as REX expands." },
  { metric: "0", label: "Hardcoded recommendation rules", desc: "Every weight, penalty, threshold, and prompt lives in the Admin configuration layer — not the codebase — to keep the business in control of its own AI." },
  { metric: "CEO-only", label: "Algorithm access boundary", desc: "Proprietary scoring formulas and weights are visible only to the CEO or a CEO-delegated Product Controller, enforced through field-level encryption and RBAC." },
];

export const REFLECTION_POINTS = [
  "Designing for trust mattered more than designing for cleverness — customers forgive a clarifying question far more readily than a confidently wrong recommendation.",
  "Giving every recommendation a visible, broken-down Match Score turned an opaque AI decision into something a customer (and the business) could actually reason about.",
  "Two entry points — free conversation and a structured Wizard — served very different customer mindsets without forking the underlying recommendation logic.",
  "Writing the BRD alongside the UX meant every screen was traceable back to a business rule, which made trade-offs (like tiered LLM routing) a product decision, not just an engineering one.",
  "Putting weights, thresholds and prompts in an Admin layer instead of code is a product choice as much as an architectural one: it decides who controls the AI after launch.",
];

/**
 * The AI response and error states — the résumé's "low-confidence,
 * no-result, cold-start, loading, empty and recovery scenarios". Each is
 * described through a part of the system already documented above (the
 * Preference Discovery Agent, the Match Score panel, the hallucination
 * guardrail, the four entry paths, the undo-able wizard), not through
 * behaviour invented for this page.
 */
export const AI_STATES: { state: string; rule: string; detail: string }[] = [
  {
    state: "Loading",
    rule: "Show the work, not a spinner",
    detail:
      "Every response is assembled by the Orchestrator and validated before display, so the wait is shown in the conversation as REX working on the request — never as a blank panel.",
  },
  {
    state: "Empty",
    rule: "Explain how to start",
    detail:
      "Before a first message, the surface says what REX can do and offers the ways in — chat, voice, an inspiration image or the guided wizard — instead of a single empty prompt.",
  },
  {
    state: "Cold start",
    rule: "Ask for the minimum",
    detail:
      "With no history to draw on, REX starts from the four explicit entry paths and asks only for the preferences it is missing, rather than guessing from nothing.",
  },
  {
    state: "Low confidence",
    rule: "Ask, don't guess",
    detail:
      "The Preference Discovery Agent asks a short, adaptive clarifying question, and the Match Score panel shows confidence openly — a weak match is never presented as a strong one.",
  },
  {
    state: "No result",
    rule: "Say so, and offer a way forward",
    detail:
      "If nothing clears the guardrail's catalogue, inventory, pricing and delivery checks, REX says so and offers the nearest paths — refine the brief, switch to the wizard, or browse ranked collections.",
  },
  {
    state: "Error & recovery",
    rule: "Never back to the start",
    detail:
      "Recovery returns the customer to the last good step — the wizard's step tracker is undo-able — so a failure costs one step, not the whole conversation.",
  },
];
