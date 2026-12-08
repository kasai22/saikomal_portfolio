import { SectionHeading } from "@/components/case-study/section-heading";
import { SurfaceCard } from "@/components/case-study/surface-card";
import { AccentCard } from "@/components/case-study/accent-card";
import { OPPORTUNITY_GOALS, OPPORTUNITY_PARAGRAPHS } from "@/features/case-study-kudra/constants/data";

/** The product opportunity discovery pointed to — and the goals it set. */
export function VisionSection() {
  return (
    <section>
      <SectionHeading label="Product Opportunity" title="From calls and paper to" accent="a digital operation" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SurfaceCard>
            <p className="mb-6 text-[15px] leading-relaxed text-ink/75">{OPPORTUNITY_PARAGRAPHS[0]}</p>
            <p className="leading-relaxed text-ink/70">{OPPORTUNITY_PARAGRAPHS[1]}</p>
          </SurfaceCard>
        </div>
        <AccentCard className="flex flex-col justify-center gap-4">
          {OPPORTUNITY_GOALS.map((goal) => (
            <div key={goal} className="flex items-center gap-3 text-[13px] text-ink/72">
              <span className="text-[color:var(--accent)]">→</span> {goal}
            </div>
          ))}
        </AccentCard>
      </div>
    </section>
  );
}
