import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { STAGGER } from "@/lib/animations/constants";
import { SectionHeading } from "@/components/case-study/section-heading";
import { AccentCard } from "@/components/case-study/accent-card";
import { DEPLOYMENT_OUTCOME, IMPACT_SUMMARY, OUTCOME_METRICS } from "@/features/case-study-kudra/constants/data";

/**
 * Live deployment first — it is the outcome that proves the rest — then the
 * coordination change in the wording Sai confirmed, then the two reported
 * figures, then what changed for the people using it.
 */
export function OutcomesSection() {
  return (
    <section>
      <SectionHeading
        label="Outcomes"
        title="Live, and"
        accent="in use by customers"
        sub="Kudra is in production with multiple clients — the outcome the rest of this case study leads to."
      />

      <AccentCard className="mb-5">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:items-center">
          <div>
            <div className="t-metric mb-2 text-[color:var(--accent)]">
              <AnimatedCounter value={DEPLOYMENT_OUTCOME.metric} />
            </div>
            <div className="text-[13px] font-semibold text-ink">{DEPLOYMENT_OUTCOME.label}</div>
          </div>
          <div className="space-y-3 lg:border-l lg:border-ink/12 lg:pl-6">
            <p className="text-[15px] leading-relaxed text-ink/80">{DEPLOYMENT_OUTCOME.coordination}</p>
            <p className="text-[13px] leading-relaxed text-ink/65">{DEPLOYMENT_OUTCOME.desc}</p>
          </div>
        </div>
      </AccentCard>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {OUTCOME_METRICS.map((m, i) => (
          <div key={m.metric + m.label} className="rounded-sm border border-ink/12 bg-ink/[0.035] p-6">
            <div className="t-metric mb-2 text-[color:var(--accent)]">
              <AnimatedCounter value={m.metric} delay={i * STAGGER.tight} />
            </div>
            <div className="mb-2 text-[13px] font-semibold text-ink">{m.label}</div>
            <div className="text-[11px] leading-relaxed text-ink/60">{m.desc}</div>
          </div>
        ))}
      </div>

      <div className="rounded-sm border border-ink/12 bg-ink/[0.035] p-6 md:p-8">
        <h3 className="mb-4 font-bold text-ink">What changed in the operation</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {IMPACT_SUMMARY.map((item) => (
            <div key={item} className="flex items-start gap-3 text-[13px] text-ink/70">
              <span className="text-[color:var(--accent)]">✦</span> {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
