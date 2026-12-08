import type {
  ArchitectureModule,
  Challenge,
  Collaborator,
  Deliverable,
  DesignPrinciple,
  Feature,
  FutureScopeItem,
  KeyInsight,
  Learning,
  LifecycleState,
  MetadataItem,
  OutcomeMetric,
  OverviewPoint,
  ProductDecision,
  ProductRequirement,
  ResearchArea,
  ScreenShowcase,
  StatItem,
  StatusColor,
  UserRole,
  WorkflowStep,
} from "@/features/case-study-kudra/types";
import { KUDRA_DEPLOYMENT, KUDRA_OUTCOMES } from "@/constants/profile";

/*
 * Kudra, told as a product case study: the operation, what discovery found,
 * the product decisions, the delivery, and a live outcome.
 *
 * Facts and their sources —
 *   · Role, dates, field research, 20% / 30%: the Nov 2026 résumé. The two
 *     percentages are quoted as reported; their measurement method is not
 *     on record, so none is described anywhere on the page.
 *   · Live with multiple clients, 250+ vehicles tracked, in-vehicle tracking
 *     devices + a centralised dashboard, manual → digital trip planning:
 *     confirmed by Sai (Dec 2026). No client names, client count, call
 *     volumes or adoption rates are on record, so none are given.
 *   · Everything else (modules, workflow, lifecycle, features, screens): the
 *     existing case study and the product screenshots.
 * Research counts, durations, time-on-task and scale figures that could not
 * be verified were removed rather than replaced.
 */
import { getUxProject } from "@/constants/projects";

const PROJECT = getUxProject("kudra");

export const HERO_TAG = "B2B Fleet & Trip Management SaaS · Live";

export const HERO_QUOTE =
  "Trips were planned by hand, and a fleet manager knew where a vehicle was when its driver called in.";

export const HERO_SUMMARY = `As Product Owner at ONDL, I owned Kudra's product and UX workflows — field research with drivers, dispatchers and fleet supervisors, the move from manual to digital trip planning, and the product around in-vehicle tracking devices and a centralised tracking dashboard. Kudra is live with multiple clients, tracking ${KUDRA_DEPLOYMENT.value} vehicles.`;

export const HERO_METADATA: MetadataItem[] = [
  { label: "Role", value: PROJECT.role },
  { label: "Team", value: "Product Owner (me) · Fleet operations SMEs · Engineering team" },
  { label: "Timeline", value: PROJECT.timeline },
  { label: "Status", value: "Live · multiple clients" },
  { label: "Domain", value: "Fleet management · B2B SaaS" },
  { label: "Tools", value: "Figma · Miro · FigJam · Notion" },
];

/** The live deployment first, then the two reported outcomes. */
export const HERO_STATS: StatItem[] = [
  { value: KUDRA_DEPLOYMENT.value, label: "Vehicles tracked live" },
  { value: "Live", label: "In production with multiple clients" },
  ...KUDRA_OUTCOMES,
];

/* 01 · Product overview & business context ------------------------------ */

export const OVERVIEW_PARAGRAPHS = [
  "Kudra is a B2B fleet and trip-management platform built at ONDL. It gives fleet managers one place to plan trips, assign drivers and vehicles, see vehicles live, log fuel and halts, and report on the fleet.",
  "Before it, the operation ran on manual trip planning and on drivers phoning fleet managers with updates — plus WhatsApp, spreadsheets and paper. Kudra replaced that with digital trip planning and vehicle tracking that fleet managers read directly from a dashboard.",
];

export const OVERVIEW_POINTS: OverviewPoint[] = [
  {
    label: "Business context",
    value:
      "Logistics teams coordinating trips across branches and hubs, where a fleet manager's picture of a moving vehicle came mostly from its driver, by phone.",
  },
  {
    label: "My ownership",
    value:
      "Product Owner. Owned product and UX workflows end to end — field research, workflow mapping, user flows and the product design engineering built from — with fleet-operations SMEs and the engineering team.",
  },
  {
    label: "Where it is now",
    value: `Live and in use by multiple clients, with ${KUDRA_DEPLOYMENT.value} vehicles tracked through the dashboard.`,
  },
];

/* 02 · The operational problem ------------------------------------------ */

export const COORDINATION_METHODS = [
  "Manual trip planning",
  "Drivers phoning fleet managers with vehicle updates",
  "WhatsApp communication",
  "Spreadsheets",
  "Paper-based tracking",
];

export const COORDINATION_PROBLEMS = [
  "No structured trip lifecycle",
  "Lack of trip visibility",
  "Poor coordination between branches",
  "No centralized fuel tracking",
  "Limited driver accountability",
  "No operational analytics",
];

export const MISSING_CONTEXT_ITEMS = [
  "Why a vehicle was moving",
  "Which trip it belonged to",
  "Who the assigned driver was",
  "Fuel usage during trips",
  "Trip completion status",
  "Branch coordination status",
];

/* 03 · Customer & user discovery ---------------------------------------- */

export const USER_ROLES: UserRole[] = [
  {
    role: "Drivers",
    icon: "📞",
    responsibilities: ["Running the trip", "Reporting progress and halts", "Fuel stops"],
    painPoints: ["Phoning in vehicle updates", "Repeating the same details to different people"],
  },
  {
    role: "Fleet Managers",
    icon: "🚛",
    responsibilities: ["Trip creation", "Vehicle and driver assignment", "Monitoring active trips", "Fleet analytics"],
    painPoints: ["Tracking many trips at once", "Waiting on a driver's call for updates", "No fuel visibility", "No central dashboard"],
  },
  {
    role: "Branch Managers",
    icon: "🏢",
    responsibilities: ["Incoming and outgoing vehicles", "Status updates", "Dispatch coordination"],
    painPoints: ["No visibility into incoming trips", "Delayed updates", "Manual communication"],
  },
  {
    role: "Accounts Teams",
    icon: "📊",
    responsibilities: ["Fuel expenses", "Driver halt payments", "Trip reconciliation"],
    painPoints: ["Missing records", "Manual verification", "No trip-level financials"],
  },
];

export const RESEARCH_AREAS: ResearchArea[] = [
  { area: "Trip planning", desc: "How trips were planned by hand, and what had to be re-entered each time" },
  { area: "Dispatch coordination", desc: "How trips were verbally coordinated between fleet and branches" },
  { area: "Driver–fleet manager communication", desc: "How vehicle updates travelled by phone, and what was lost on the way" },
  { area: "Trip tracking", desc: "How teams monitored vehicle movement and status" },
  { area: "Fuel logging", desc: "Paper records and their accuracy gaps" },
  { area: "Branch coordination", desc: "How branches learned about incoming deliveries" },
  { area: "Reporting", desc: "What managers assembled by hand each month" },
];

export const RESEARCH_APPROACH =
  "Interviews and observation with drivers, dispatchers and fleet supervisors — watching trips being planned and coordinated rather than only asking about it. The focus was the communication between drivers and fleet managers: who needed which update, when, and how it reached them.";

/* 04 · Existing workflow & communication challenges --------------------- */

export const KEY_INSIGHTS: KeyInsight[] = [
  {
    num: "01",
    title: "Trips, Not Vehicles, Are the Operational Unit",
    desc: 'Managers talked about "the Chennai trip", never "truck KA-01-AB-1234". This became the foundation of the product strategy.',
  },
  {
    num: "02",
    title: "Operational Data Was Fragmented",
    desc: "Trip information lived across calls, WhatsApp, spreadsheets and memory. Status updates depended on a driver phoning a fleet manager.",
  },
  {
    num: "03",
    title: "Managers Needed Real-Time Visibility",
    desc: "Active trips, delayed vehicles, driver activity, fuel and completion status — without having to call a driver to find out.",
  },
  {
    num: "04",
    title: "Branches Needed Automatic Updates",
    desc: "Destination branches were often unaware of incoming vehicles, so they could not plan for arrivals.",
  },
];

/* 05 · Product opportunity ---------------------------------------------- */

export const OPPORTUNITY_PARAGRAPHS = [
  "The opportunity was to digitise the two things the operation ran on: the trip plan and the vehicle update. If trips were planned in the product and vehicles reported their own position, a fleet manager would no longer depend on a driver's call to know where things stood.",
  "Making the trip — not the vehicle — the unit of work tied the two together: every vehicle movement belongs to a planned trip, with its own state from creation to closure.",
];

export const OPPORTUNITY_GOALS = [
  "Digitise trip planning",
  "Give fleet managers direct vehicle visibility",
  "Reduce dependence on phone-based updates",
  "Tie every vehicle movement to a trip",
  "Report from trip data, not by hand",
];

/* 06 · Product requirements & decisions --------------------------------- */

export const PRODUCT_REQUIREMENTS: ProductRequirement[] = [
  {
    title: "Plan a trip digitally",
    detail: "Origin, destination, driver, vehicle, route and freight in one workflow — replacing manual trip planning.",
  },
  {
    title: "See a vehicle without calling its driver",
    detail: "Live position, status and halt history from in-vehicle tracking devices, on one dashboard.",
  },
  {
    title: "Tie every movement to a trip",
    detail: "A trip record with a lifecycle state, from creation through dispatch and monitoring to closure.",
  },
  {
    title: "Tell the destination branch automatically",
    detail: "Notifications when a trip is created or dispatched, instead of a WhatsApp chain.",
  },
  {
    title: "Capture cost inside the trip",
    detail: "Fuel, halts and odometer readings recorded during the trip, not reconstructed afterwards.",
  },
  {
    title: "Handle real exceptions",
    detail: "Reroutes and driver swaps handled inside the trip states rather than around them.",
  },
];

export const PRODUCT_DECISIONS: ProductDecision[] = [
  {
    decision: "Model the product around the trip, not the vehicle",
    why: "In the field, managers talked about “the Chennai trip”, never a registration number.",
    implication:
      "Vehicles became an attribute of a trip; exception handling moved into the trip states; reports are built from trip records.",
  },
  {
    decision: "Pair in-vehicle tracking devices with a centralised dashboard",
    why: "A fleet manager's view of a vehicle depended on its driver calling in.",
    implication:
      "Fleet managers read location, status and halts directly — and registering a vehicle with its GPS device became a core onboarding workflow.",
  },
  {
    decision: "One trip record, different views per role",
    why: "Fleet managers, branch managers and accounts teams need different things from the same trip.",
    implication: "One source of truth, with a surface shaped to each role's part of the work.",
  },
  {
    decision: "Suggest frequent routes from trip history",
    why: "Planning a trip meant re-entering the same routes by hand.",
    implication: "Faster trip creation, and routes standardised across branches.",
  },
];

/* 07 · Scope ------------------------------------------------------------ */

export const ARCHITECTURE_MODULES: ArchitectureModule[] = [
  { module: "Dashboard", icon: "📊", desc: "Real-time fleet status, active trips, vehicle states, and operational KPIs." },
  { module: "Trip Management", icon: "🗺️", desc: "Create, dispatch, monitor, and close trips through a structured lifecycle." },
  { module: "Vehicle Management", icon: "🚛", desc: "Vehicle profiles, maintenance records, performance analytics, and status." },
  { module: "Driver Management", icon: "👤", desc: "Driver profiles, trip history, halt logs, and efficiency tracking." },
  { module: "Reports & Analytics", icon: "📈", desc: "Fleet-wide reports on fuel, trips, vehicles, and drivers with export." },
  { module: "Notifications", icon: "🔔", desc: "Automatic branch alerts and operational announcements across hubs." },
  { module: "Frequent Routes", icon: "📍", desc: "Route suggestions based on historical trip data to speed up creation." },
  { module: "Locations", icon: "🏢", desc: "Manage branches, hubs, and delivery points used in trip planning." },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { step: "01", title: "Trip Creation", items: ["Select origin and destination", "Assign driver and vehicle", "Select route from frequent route suggestions", "Add freight and planned trip details"] },
  { step: "02", title: "Trip Dispatch", items: ["Capture starting odometer", "Record starting fuel level", "Confirm dispatch — status changes to Dispatched", "Automatic notifications sent to destination branch"] },
  { step: "03", title: "Ongoing Monitoring", items: ["Track vehicle movement on live map", "Monitor trip progress and checkpoints", "View refueling updates in real-time", "Track driver halt activity and delays"] },
  { step: "04", title: "Fuel Tracking", items: ["Operators record refueling amount and cost", "Fuel quantity and location captured per stop", "Enables mileage and efficiency reporting", "Data tied directly to the active trip record"] },
  { step: "05", title: "Driver Halt Tracking", items: ["System records halt locations and durations", "Halt reasons and waiting times captured", "Improves operational accountability", "Supports driver payment calculations"] },
  { step: "06", title: "Trip Completion", items: ["Capture ending odometer and fuel level", "Platform auto-calculates distance, mileage, and fuel efficiency", "Trip duration and completion time recorded", "Status moves to Completed → Closed"] },
  { step: "07", title: "Reports & Analytics", items: ["Vehicle reports — mileage, fuel efficiency, utilization", "Driver reports — halt duration, trip completion history", "Operational reports — route performance, fleet utilization trends"] },
];

export const LIFECYCLE_STATES: LifecycleState[] = [
  { state: "Created", desc: "Trip defined with all operational details" },
  { state: "Dispatched", desc: "Vehicle and driver confirmed, branch notified" },
  { state: "Ongoing", desc: "Trip in motion, live tracking active" },
  { state: "Completed", desc: "Destination reached, metrics captured" },
  { state: "Closed", desc: "Financial reconciliation complete" },
];

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  { p: "High readability", d: "Operators read dashboards at a glance — typography and contrast have to work under pressure" },
  { p: "Minimal cognitive load", d: "Show only what's needed for the current task; everything else one click away" },
  { p: "Status-first hierarchy", d: "Trip and vehicle states always take visual precedence over secondary data" },
  { p: "Data clarity", d: "Numbers and operational metrics are the product — they must be immediately parseable" },
  { p: "Scannable interfaces", d: "Tables, cards, and lists designed for rapid vertical scanning under pressure" },
];

export const UI_DECISIONS = [
  "Color-coded trip states (Created / Dispatched / Ongoing / Completed / Closed)",
  "Structured dashboard cards with consistent header, filter, and data zones",
  "Clear typography hierarchy — metrics large, labels small, metadata smallest",
  "Modular analytics widgets that can be added/removed per user role",
  "Simplified operational tables with status-first column ordering",
];

export const STATUS_COLORS: StatusColor[] = [
  { state: "Moving", color: "#22c55e", label: "Green" },
  { state: "Halted", color: "#956807", label: "Amber" },
  { state: "Stopped", color: "#ef4444", label: "Red" },
  { state: "Inactive", color: "#6b7280", label: "Grey" },
];

/* 09 · The digital trip-planning solution ------------------------------- */

export const SCREEN_SHOWCASE: ScreenShowcase[] = [
  {
    imageSrc: "/kudra/live-tracking.png",
    title: "Live Tracking",
    desc: "Real-time vehicle route visualization on an interactive map, with halt-point timeline, duration markers, and 48-hour playback. Operators can trace a vehicle's exact path and pinpoint every stop.",
    tag: "Live Tracking Module",
  },
  {
    imageSrc: "/kudra/fleet-management.png",
    title: "Fleet Management",
    desc: "A structured vehicle registry showing GPS device IDs, vehicle numbers, last known location, operational status (In Transit / Idle / Inactive), and inline action controls for live tracking and editing.",
    tag: "Fleet Management Module",
  },
  {
    imageSrc: "/kudra/vehicle-reports.png",
    title: "Vehicle Reports",
    desc: "Per-vehicle analytics covering total distance, average and maximum speed, running hours, idle time, and halt points — filterable by date range. Enables managers to measure efficiency and identify underperforming assets.",
    tag: "Reports Module",
  },
  {
    imageSrc: "/kudra/add-device.png",
    title: "Add New Device",
    desc: "Onboarding a vehicle and its tracking device in one workflow — vehicle number, GPS device ID, vehicle type, capacity, service number, body type, FastTag ID and driver assignment. Without it, the live dashboard has nothing to show.",
    tag: "Fleet Management · Add Device",
  },
];

export const FEATURES: Feature[] = [
  { feature: "Trip Lifecycle Management", icon: "🗺️", detail: "A structured state machine — Created → Dispatched → Ongoing → Completed → Closed — gives every stakeholder clear visibility into where a trip stands without any manual communication." },
  { feature: "Frequent Route Suggestions", icon: "📍", detail: "The system analyzed historical trips to recommend frequently used routes. Benefits: faster trip creation, reduced manual effort, and standardized operational workflows across branches." },
  { feature: "Fuel Tracking", icon: "⛽", detail: "Fuel logs integrated directly into trip workflows — enabling mileage tracking, fuel efficiency reporting, and cost visibility per trip tied to the live operational record." },
  { feature: "Driver Halt Tracking", icon: "⏸️", detail: "Operators could track halt duration and delays during trips — improving operational accountability, driver payment workflows, and delay visibility for fleet managers." },
  { feature: "Live Vehicle Tracking", icon: "📡", detail: "In-vehicle tracking devices feed a centralised dashboard, so fleet managers see each vehicle's position, status and halts directly — rather than relying on a driver's phone call for an update." },
  { feature: "Branch Notifications", icon: "📣", detail: "Automatic announcements triggered when trips were created or dispatched. Replaced WhatsApp chains with context-aware, timestamped notifications across hubs." },
  { feature: "Fleet Analytics", icon: "📊", detail: "Integrated analytics enabling vehicle performance tracking, driver efficiency monitoring, operational optimization, and fleet utilization analysis — all from live trip data." },
];

export const CHALLENGES: Challenge[] = [
  {
    ch: "Designing for Complex Logistics Workflows",
    detail: "Fleet operations involved multiple stakeholders and edge-case scenarios — vehicles rerouted mid-trip, drivers swapping, branches changing plans. Balancing simplicity with operational depth became a central design challenge.",
    solution: "Built flexible trip states with override capabilities and designed exception handling directly into the workflow — not as an afterthought.",
  },
  {
    ch: "Managing Data-Heavy Interfaces",
    detail: "The platform required displaying large amounts of operational information without overwhelming users. A single dashboard could surface hundreds of data points simultaneously.",
    solution: "Careful prioritization of visual hierarchy, information grouping, and dashboard readability — with progressive disclosure to keep the primary view clean.",
  },
  {
    ch: "Multiple Stakeholder Needs",
    detail: "Fleet managers, branch managers, and accounts teams required different workflows and levels of visibility from the same underlying data. One screen could not serve all roles equally.",
    solution: "Role-based views with shared data — same trip record, different UI surfaces depending on who's looking. The product supported fleet ops, branch coordination, financial reconciliation, and driver monitoring.",
  },
];

/* 10 · Collaboration & delivery ---------------------------------------- */

export const COLLABORATORS: Collaborator[] = [
  {
    who: "Drivers, dispatchers & fleet supervisors",
    role: "Field research participants — and the people whose day-to-day coordination the product changes.",
  },
  {
    who: "Fleet operations SMEs",
    role: "Domain expertise in how trips, halts, fuel and branch handovers actually work, alongside the field research.",
  },
  {
    who: "Engineering team",
    role: "Built the platform from the workflow maps, trip lifecycle, user flows and designs I owned.",
  },
];

/* 11 · Outcomes --------------------------------------------------------- */

/** The headline outcome, in the wording Sai confirmed. */
export const DEPLOYMENT_OUTCOME = {
  metric: KUDRA_DEPLOYMENT.value,
  label: "Vehicles tracked live, across multiple clients",
  desc: "Kudra is in production. Its customers plan trips digitally and track their vehicles through the dashboard.",
  coordination:
    "Improved driver–fleet manager coordination through vehicle tracking devices and a centralised tracking interface, enabling more accurate communication and better operational visibility while reducing dependence on manual phone-based updates.",
};

/**
 * The two reported outcomes, read from `KUDRA_OUTCOMES` so the case study,
 * the home card and the experience list cannot disagree. Quoted as reported
 * on the résumé; no measurement method is described because none is on
 * record.
 */
export const OUTCOME_METRICS: OutcomeMetric[] = [
  {
    metric: KUDRA_OUTCOMES[0].value,
    label: "Less trip-creation effort",
    desc: "Consolidating trip creation, driver assignment and vehicle allocation into one structured workflow — with frequent-route suggestions — cut the effort of creating a trip.",
  },
  {
    metric: KUDRA_OUTCOMES[1].value,
    label: "Less manual operational effort",
    desc: "Moving coordination out of calls, WhatsApp and spreadsheets and into trip states that everyone can see reduced the manual work of running the fleet day to day.",
  },
];

/** What the workflow was designed to change — stated as design outcomes, not numbers. */
export const IMPACT_SUMMARY = [
  "Manual trip planning replaced by digital trip planning",
  "Fleet managers see vehicles directly, without waiting for a call",
  "Every vehicle movement tied to a structured trip",
  "Active trip visibility across branches",
  "Trip cost records — fuel, driver allowances, tolls — captured inside the workflow",
  "Fleet reports generated from trip data instead of compiled by hand",
  "Driver halt tracking and fuel analytics for accountability",
];

/* 12 · Learnings & future opportunities -------------------------------- */

export const LEARNINGS: Learning[] = [
  { l: "Map the operation before the product", d: "The best decisions came from mapping how trips were actually planned and coordinated — by hand and by phone — before deciding what the product should do about it." },
  { l: "The unit of work is a product decision", d: "Choosing the trip over the vehicle changed the information architecture, the states, the reports and what engineering built. It was the most consequential call on the project." },
  { l: "Visibility replaces asking", d: "Once a fleet manager could see a vehicle on the dashboard, a whole category of phone calls stopped being necessary. Visibility is a feature, not a side effect." },
  { l: "Hardware is part of the product", d: "A tracking dashboard is only as good as the device registry behind it, so onboarding a vehicle with its device had to be a first-class workflow." },
  { l: "Design for the worst moment", d: "This is a tool used when something has gone wrong — a delayed vehicle, a missed delivery, a fuel discrepancy. It has to be calm, clear and fast when the user is not." },
];

export const FINAL_REFLECTION_PARAGRAPHS = [
  "Kudra started as a coordination problem: trips planned by hand, and vehicle updates that arrived by phone.",
  `It is now a live product — multiple clients plan trips digitally and track ${KUDRA_DEPLOYMENT.value} vehicles from one dashboard.`,
  "The work that mattered most was product work: deciding what the unit of work was, what had to go digital first, and what a fleet manager should be able to see without calling a driver.",
];

export const FINAL_REFLECTION_QUOTE =
  "Owning the product meant owning the operational change, not just the screens.";

export const FUTURE_SCOPE: FutureScopeItem[] = [
  { title: "Multi-Stop Trip Workflows", icon: "🛣️", desc: "Support complex trips with multiple waypoints, intermediate pickups, and sequential delivery confirmations." },
  { title: "AI-Powered Route Optimization", icon: "🗺️", desc: "AI-powered routing that suggests optimal paths based on traffic, distance, fuel efficiency, and historical trip data." },
  { title: "Predictive Fuel Analytics", icon: "⛽", desc: "ML-driven fuel consumption forecasting based on route, vehicle age, load weight, and driver behavior patterns." },
  { title: "Driver Mobile Application", icon: "📱", desc: "Companion app for drivers enabling trip confirmation, halt logging, fuel entry, and delivery confirmation from the field." },
  { title: "Automated Dispatch Planning", icon: "🤖", desc: "AI-assisted dispatch that matches available vehicles and drivers to incoming trip requests based on capacity and location." },
  { title: "Fleet Intelligence Systems", icon: "📊", desc: "Executive-level fleet intelligence dashboards with trend analysis, predictive maintenance alerts, and cost optimization." },
];

export const DELIVERABLES: Deliverable[] = [
  { d: "Field Research", icon: "🔍" },
  { d: "User Personas", icon: "👤" },
  { d: "Workflow Mapping", icon: "🗺️" },
  { d: "User Flows", icon: "🔀" },
  { d: "Wireframes", icon: "📐" },
  { d: "Dashboard UX", icon: "📊" },
  { d: "High-Fidelity UI", icon: "🎨" },
  { d: "Design System", icon: "🧩" },
  { d: "Operational Workflows", icon: "⚙️" },
  { d: "Analytics Experience", icon: "📈" },
];
