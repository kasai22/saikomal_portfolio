import { SectionHeading } from "@/components/case-study/section-heading";
import { SurfaceCard } from "@/components/case-study/surface-card";
import { KEY_INSIGHTS } from "@/features/case-study-kudra/constants/data";

export function KeyInsightsSection() {
  return (
    <section>
      <SectionHeading
        label="Workflow & Communication Challenges"
        title="What discovery"
        accent="found"
        sub="Four findings from the field, each of which became a requirement or a product decision."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {KEY_INSIGHTS.map((ins) => (
          <SurfaceCard key={ins.num}>
            <div className="mb-4 text-2xl font-bold text-[color:var(--accent)] opacity-25">
              {ins.num}
            </div>
            <h3 className="t-h4 mb-3 text-ink">{ins.title}</h3>
            <p className="text-[13px] leading-relaxed text-ink/65">{ins.desc}</p>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
