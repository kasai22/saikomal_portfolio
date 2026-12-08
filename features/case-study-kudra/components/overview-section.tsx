import { SectionHeading } from "@/components/case-study/section-heading";
import { AccentCard } from "@/components/case-study/accent-card";
import { OVERVIEW_PARAGRAPHS, OVERVIEW_POINTS } from "@/features/case-study-kudra/constants/data";

export function OverviewSection() {
  return (
    <section>
      <SectionHeading label="Product Overview" title="The product and" accent="its context" />
      <AccentCard className="mb-6">
        <p className="mb-4 text-[15px] leading-relaxed text-ink/75">{OVERVIEW_PARAGRAPHS[0]}</p>
        <p className="leading-relaxed text-ink/70">{OVERVIEW_PARAGRAPHS[1]}</p>
      </AccentCard>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {OVERVIEW_POINTS.map((p) => (
          <div key={p.label} className="rounded-sm border border-ink/12 bg-ink/[0.035] p-6">
            <div className="mb-4 h-0.5 w-8 rounded-full bg-[color:var(--accent)]" />
            <h3 className="t-h4 mb-2 text-ink">{p.label}</h3>
            <p className="text-[13px] leading-relaxed text-ink/65">{p.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
