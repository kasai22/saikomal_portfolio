import { SectionHeading } from "@/components/case-study/section-heading";
import { SurfaceCard } from "@/components/case-study/surface-card";
import { PRODUCT_DECISIONS, PRODUCT_REQUIREMENTS } from "@/features/case-study-kudra/constants/data";

/**
 * What the product had to do, then the decisions that shaped how — each
 * with the evidence behind it and what it changed downstream. Every
 * requirement and decision is drawn from the documented workflow, features
 * and field-research insights; none is invented for this section.
 */
export function RequirementsDecisionsSection() {
  return (
    <section>
      <SectionHeading
        label="Product Requirements & Decisions"
        title="What it had to do,"
        accent="and why it works this way"
        sub="Discovery turned into a short list of requirements — and a handful of decisions that shaped everything engineering built after them."
      />

      <ol className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCT_REQUIREMENTS.map((r, i) => (
          <li key={r.title} className="rounded-sm border border-ink/12 bg-ink/[0.035] p-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--accent)]">
              R{String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="t-h4 mb-2 mt-2 text-ink">{r.title}</h3>
            <p className="text-[13px] leading-relaxed text-ink/65">{r.detail}</p>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PRODUCT_DECISIONS.map((d) => (
          <SurfaceCard key={d.decision} className="p-5 md:p-6">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--accent)]">
              Decision
            </p>
            <h3 className="t-h4 mb-4 text-ink">{d.decision}</h3>
            <dl className="space-y-3 text-[13px] leading-relaxed">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-ink/60">Why</dt>
                <dd className="mt-1 text-ink/70">{d.why}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-ink/60">
                  What it changed
                </dt>
                <dd className="mt-1 text-ink/70">{d.implication}</dd>
              </div>
            </dl>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
