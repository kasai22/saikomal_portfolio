import { SectionHeading } from "@/components/case-study/section-heading";
import { PinnedNarrative, type NarrativeStage } from "@/components/case-study/pinned-narrative";
import {
  COORDINATION_METHODS,
  DEPLOYMENT_OUTCOME,
  LIFECYCLE_STATES,
  OUTCOME_METRICS,
  WORKFLOW_STEPS,
} from "@/features/case-study-kudra/constants/data";

/**
 * The Kudra transformation, as one continuous scroll.
 *
 * Four stages, in the order the operation actually moved through them:
 * manual planning and phone updates → digital trip planning → tracked,
 * trip-centric vehicles → a live, multi-client operation. Each stage is
 * assembled from content already in this case study, and nothing is added:
 *
 *   01  `COORDINATION_METHODS` — how the work was planned and coordinated
 *   02  `WORKFLOW_STEPS`       — the seven digital trip-planning steps
 *   03  `LIFECYCLE_STATES`     — the trip state machine, fed by tracking
 *   04  `DEPLOYMENT_OUTCOME` + `OUTCOME_METRICS` — the live deployment and
 *       the two reported outcomes, verbatim
 *
 * No metric here is derived, rounded or invented.
 *
 * The screenshots are the real product screens already used in the Screen
 * Showcase section further down, each paired with the stage it evidences —
 * a trip being created, the fleet registry, live tracking, the reports view.
 */

const STAGES: NarrativeStage[] = [
  {
    step: "01",
    title: "Manual planning, phone updates",
    detail:
      "Trips were planned by hand, and a vehicle's status lived with whichever driver last phoned in.",
    items: COORDINATION_METHODS,
    image: {
      src: "/kudra/add-device.png",
      alt: "Kudra — registering a vehicle and its GPS tracking device",
      width: 1918,
      height: 1026,
    },
  },
  {
    step: "02",
    title: "Digital trip planning",
    detail:
      "The manual process became seven defined digital steps, from planning a trip through to reporting on it.",
    items: WORKFLOW_STEPS.map((step) => step.title),
    image: {
      src: "/kudra/fleet-management.png",
      alt: "Kudra — structured vehicle registry with operational status",
      width: 1918,
      height: 1026,
    },
  },
  {
    step: "03",
    title: "Tracked, trip-centric vehicles",
    detail:
      "In-vehicle tracking devices fed a central dashboard, and every movement belonged to a trip with its own state.",
    items: LIFECYCLE_STATES.map((state) => state.state),
    image: {
      src: "/kudra/live-tracking.png",
      alt: "Kudra — live trip tracking with halt-point timeline",
      width: 1918,
      height: 1026,
    },
  },
  {
    step: "04",
    title: "A live, multi-client operation",
    detail:
      "Kudra is in production with multiple clients, and fleet managers read vehicle status from the dashboard rather than waiting for a call.",
    items: [
      `${DEPLOYMENT_OUTCOME.metric} · ${DEPLOYMENT_OUTCOME.label}`,
      ...OUTCOME_METRICS.map((m) => `${m.metric} · ${m.label}`),
    ],
    image: {
      src: "/kudra/vehicle-reports.png",
      alt: "Kudra — per-vehicle analytics and utilisation reporting",
      width: 1918,
      height: 1026,
    },
  },
];

export function TransformationSection() {
  return (
    <section>
      <SectionHeading
        label="The Digital Trip-Planning Solution"
        title="From manual planning to a"
        accent="live digital operation"
        sub="The same operation at four points: manual planning and phone updates, digital trip planning, tracked vehicles, and a live multi-client product."
      />
      <PinnedNarrative stages={STAGES} label="How Kudra changed fleet operations" />
    </section>
  );
}
