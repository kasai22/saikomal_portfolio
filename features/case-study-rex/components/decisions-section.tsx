import { SectionHeading } from "@/components/case-study/section-heading";
import { SurfaceCard } from "@/components/case-study/surface-card";
import { PRODUCT_DECISIONS } from "@/features/case-study-rex/constants/data";

/** The product and AI/ML trade-offs, each with what it cost. */
export function DecisionsSection() {
  return (
    <section>
      <SectionHeading
        label="Product Decisions & Trade-offs"
        title="Every choice"
        accent="cost something"
        sub="The decisions that shaped REX as specified in the BRD — each with the evidence behind it and what it gives up."
      />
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
                  Trade-off
                </dt>
                <dd className="mt-1 text-ink/70">{d.tradeoff}</dd>
              </div>
            </dl>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
