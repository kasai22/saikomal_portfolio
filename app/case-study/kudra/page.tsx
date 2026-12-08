import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyCta } from "@/components/case-study/case-study-cta";
import { getUxProject, uxProjectTitle } from "@/constants/projects";
import { HeroSection } from "@/features/case-study-kudra/components/hero-section";
import { OverviewSection } from "@/features/case-study-kudra/components/overview-section";
import { ProblemStatementSection } from "@/features/case-study-kudra/components/problem-statement-section";
import { ResearchSection } from "@/features/case-study-kudra/components/research-section";
import { TargetAudienceSection } from "@/features/case-study-kudra/components/target-audience-section";
import { KeyInsightsSection } from "@/features/case-study-kudra/components/key-insights-section";
import { ProcessArtifactsSection } from "@/features/case-study-kudra/components/process-artifacts-section";
import { VisionSection } from "@/features/case-study-kudra/components/vision-section";
import { RequirementsDecisionsSection } from "@/features/case-study-kudra/components/requirements-decisions-section";
import { CourseCorrection } from "@/components/case-study/course-correction";
import { InformationArchitectureSection } from "@/features/case-study-kudra/components/information-architecture-section";
import { CollaborationSection } from "@/features/case-study-kudra/components/collaboration-section";
import { DeliverablesSection } from "@/features/case-study-kudra/components/deliverables-section";
import { ChallengesSection } from "@/features/case-study-kudra/components/challenges-section";
import { TransformationSection } from "@/features/case-study-kudra/components/transformation-section";
import { CoreWorkflowSection } from "@/features/case-study-kudra/components/core-workflow-section";
import { UserFlowSection } from "@/features/case-study-kudra/components/user-flow-section";
import { KeyFeaturesSection } from "@/features/case-study-kudra/components/key-features-section";
import { HighFidelitySection } from "@/features/case-study-kudra/components/high-fidelity-section";
import { DesignSystemSection } from "@/features/case-study-kudra/components/design-system-section";
import { OutcomesSection } from "@/features/case-study-kudra/components/outcomes-section";
import { LearningsSection } from "@/features/case-study-kudra/components/learnings-section";
import { FutureScopeSection } from "@/features/case-study-kudra/components/future-scope-section";
import { cssVars } from "@/lib/css-vars";
import { SectionRail } from "@/components/case-study/section-rail";

const PROJECT = getUxProject("kudra");

export const metadata: Metadata = {
  title: `${uxProjectTitle(PROJECT)} — Case Study`,
  description: PROJECT.seoDescription,
  alternates: { canonical: PROJECT.href },
  // Without this the page inherits the home page's preview, so a shared case
  // study link would read as the portfolio rather than the case study.
  openGraph: {
    title: `${uxProjectTitle(PROJECT)} — Product case study — Sai Komal`,
    description: PROJECT.seoDescription,
    url: PROJECT.href,
    siteName: "Sai Komal Portfolio",
    type: "article",
  },
};

const ACCENT_VARS = cssVars({
  "--accent": "#956807",
  "--accent-subtle": "rgba(149,104,7,0.12)",
  "--accent-border": "rgba(245,183,49,0.25)",
});

export default function KudraCaseStudyPage() {
  return (
    <div style={ACCENT_VARS} className="min-h-screen bg-paper text-ink">
      <SectionRail />
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-6 px-6 pb-16">
        <div className="border-ink/12 overflow-hidden rounded-sm border lg:hidden">
          <Image
            src="/figmaAssets/kudra-dashboard.png"
            alt="Kudra fleet operations dashboard"
            width={1917}
            height={1020}
            className="block h-auto w-full"
          />
        </div>

        {/* Told as a product case study, in twelve beats: the product and
            its business context, the operational problem, discovery, what it
            found, the opportunity, requirements and decisions, scope,
            collaboration and delivery, the solution, outcomes, then learnings
            and what comes next. The design evidence stays, inside the story it
            supports. */}
        <OverviewSection />
        <ProblemStatementSection />
        <ResearchSection />
        <TargetAudienceSection />
        <KeyInsightsSection />
        <ProcessArtifactsSection />
        <VisionSection />
        <RequirementsDecisionsSection />
        <CourseCorrection
          firstTake="I modelled the product around vehicles, because that is how the fleet data was structured — one record per truck, with trips hanging off it."
          whatChangedIt="Every field session contradicted it. Managers never said a registration number; they said “the Chennai trip”. The data model matched the database, not the way anyone actually worked."
          whatIDid="Rebuilt the information architecture around the trip as the core operational unit, with vehicles as an attribute of it. Exception handling — reroutes, driver swaps — moved into the trip states rather than being bolted on afterwards."
          cost="The early information architecture and wireframes were thrown away — before any high-fidelity UI was built, which is when a reversal is cheapest."
        />
        <InformationArchitectureSection />
        <CollaborationSection />
        <DeliverablesSection />
        <ChallengesSection />
        {/* The whole arc in one scroll, then the detail that evidences it. */}
        <TransformationSection />
        <CoreWorkflowSection />
        <UserFlowSection />
        <KeyFeaturesSection />
        <HighFidelitySection />
        <DesignSystemSection />
        <OutcomesSection />
        <LearningsSection />
        <FutureScopeSection />

        <CaseStudyCta tagline="Let's build products that change how an operation runs." />
      </div>
    </div>
  );
}
