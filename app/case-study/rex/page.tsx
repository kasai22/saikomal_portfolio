import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyCta } from "@/components/case-study/case-study-cta";
import { getUxProject, uxProjectTitle } from "@/constants/projects";
import { cssVars } from "@/lib/css-vars";
import { HeroSection } from "@/features/case-study-rex/components/hero-section";
import { OverviewSection } from "@/features/case-study-rex/components/overview-section";
import { ProblemStatementSection } from "@/features/case-study-rex/components/problem-statement-section";
import { SolutionSection } from "@/features/case-study-rex/components/solution-section";
import { KeyFeaturesSection } from "@/features/case-study-rex/components/key-features-section";
import { AgentArchitectureSection } from "@/features/case-study-rex/components/agent-architecture-section";
import { AiStatesSection } from "@/features/case-study-rex/components/ai-states-section";
import { ProcessArtifactsSection } from "@/features/case-study-rex/components/process-artifacts-section";
import { CourseCorrection } from "@/components/case-study/course-correction";
import { HighFidelityScreensSection } from "@/features/case-study-rex/components/high-fidelity-screens-section";
import { OutcomesSection } from "@/features/case-study-rex/components/outcomes-section";
import { ReflectionSection } from "@/features/case-study-rex/components/reflection-section";
import { SectionRail } from "@/components/case-study/section-rail";
import { WhyAiSection } from "@/features/case-study-rex/components/why-ai-section";
import { DecisionsSection } from "@/features/case-study-rex/components/decisions-section";
import { StatusSection } from "@/features/case-study-rex/components/status-section";

const PROJECT = getUxProject("rex");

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
  "--accent": "#8B6C32",
  "--accent-subtle": "rgba(139,108,50,0.12)",
  "--accent-border": "rgba(139,108,50,0.30)",
});

export default function RexCaseStudyPage() {
  return (
    <div style={ACCENT_VARS} className="min-h-screen bg-paper text-ink">
      <SectionRail />
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-6 px-6 pb-16">
        <div className="border-ink/12 overflow-hidden rounded-sm border lg:hidden">
          <Image
            src="/rex/rex-hero.svg"
            alt="Onliest REX interface"
            width={1920}
            height={1200}
            className="block h-auto w-full"
          />
        </div>

        {/* An AI product-management story: the product and my ownership,
            the customer problem, why AI (and where not), the solution, then
            the system, the decisions and their trade-offs, the requirements
            for uncertainty and failure, the requirements in the BRD, the
            evidence, and an honest status. */}
        <OverviewSection />
        <ProblemStatementSection />
        <WhyAiSection />
        <SolutionSection />
        <KeyFeaturesSection />
        <AgentArchitectureSection />
        <ProcessArtifactsSection />
        <DecisionsSection />
        <AiStatesSection />
        <OutcomesSection />
        <HighFidelityScreensSection />
        <CourseCorrection
          firstTake="I designed the conversational flow first and treated the guided wizard as a fallback for people who did not get on with chat."
          whatChangedIt="Walking the flows with the fashion curator made it obvious that a blank conversation is its own blank page. For a high-value purchase, plenty of customers want to be led — the wizard was not a fallback, it was a first-class path."
          whatIDid="Gave both modes the same Match Score panel and the same underlying engine, so neither is the degraded option, and put four explicit entry paths on the landing instead of one prompt."
          cost="The scoring panel had to be redesigned to work in two very different layouts rather than one."
        />
        <StatusSection />
        <ReflectionSection />

        <CaseStudyCta tagline="Let's build AI products people can actually trust." />
      </div>
    </div>
  );
}
