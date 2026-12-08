import { SectionHeading } from "@/components/case-study/section-heading";
import { AccentCard } from "@/components/case-study/accent-card";
import { IMPLEMENTATION_STATUS } from "@/features/case-study-rex/constants/data";

/**
 * Where REX stands, stated plainly. It is pre-launch, so this case study
 * claims ownership of the requirements and the product definition — not
 * deployment, adoption or model performance.
 */
export function StatusSection() {
  return (
    <section>
      <SectionHeading label="Status" title="Where REX" accent="stands" />
      <AccentCard>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink/60">
              Implementation status
            </p>
            <p className="t-h3 mt-2 text-[color:var(--accent)]">{IMPLEMENTATION_STATUS}</p>
          </div>
          <div className="space-y-3 text-[13px] leading-relaxed text-ink/72">
            <p>
              What is delivered: the Business Requirements Document, the AI requirements and
              guardrails it specifies, the admin governance model, and the conversational, wizard,
              upload and browse flows with their uncertainty and recovery behaviour.
            </p>
            <p>
              What this page does not claim: a production launch, customer adoption, revenue or
              model-performance results. Those belong to the next chapter, not this one.
            </p>
          </div>
        </div>
      </AccentCard>
    </section>
  );
}
