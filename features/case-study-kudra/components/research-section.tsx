import { SectionHeading } from "@/components/case-study/section-heading";
import { AccentCard } from "@/components/case-study/accent-card";
import { RESEARCH_APPROACH, RESEARCH_AREAS } from "@/features/case-study-kudra/constants/data";

export function ResearchSection() {
  return (
    <section>
      <SectionHeading label="Customer & User Discovery" title="Understanding the" accent="operation first-hand" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <p className="mb-6 leading-relaxed text-ink/70">
            I ran field research with drivers, dispatchers and fleet supervisors to understand how
            the operation actually worked. It focused on:
          </p>
          <div className="space-y-3">
            {RESEARCH_AREAS.map((r) => (
              <div key={r.area} className="flex items-start gap-4 rounded-sm border border-ink/12 bg-ink/[0.035] p-4">
                <div className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                <div>
                  <div className="text-[13px] font-semibold text-ink">{r.area}</div>
                  <div className="mt-0.5 text-[13px] text-ink/60">{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <AccentCard className="flex flex-col justify-center">
          <h3 className="mb-2 text-[15px] font-bold text-[color:var(--accent)]">Research Approach</h3>
          <p className="text-[13px] leading-relaxed text-ink/65">{RESEARCH_APPROACH}</p>
        </AccentCard>
      </div>
    </section>
  );
}
