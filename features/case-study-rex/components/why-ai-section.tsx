import { SectionHeading } from "@/components/case-study/section-heading";
import { AccentCard } from "@/components/case-study/accent-card";
import { WHY_AI } from "@/features/case-study-rex/constants/data";

/**
 * The product case for AI here, and its limits — the question a product
 * manager has to answer before an architecture diagram means anything.
 */
export function WhyAiSection() {
  return (
    <section>
      <SectionHeading
        label="Why AI"
        title="The right tool —"
        accent="with boundaries"
        sub="AI was chosen for the parts of the problem that need judgement, and kept out of the parts that need facts."
      />
      <AccentCard className="mb-6">
        <p className="text-[15px] leading-relaxed text-ink/80">{WHY_AI.intro}</p>
      </AccentCard>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {WHY_AI.reasons.map((r) => (
          <div key={r.title} className="rounded-sm border border-ink/12 bg-ink/[0.035] p-6">
            <div className="mb-4 h-0.5 w-8 rounded-full bg-[color:var(--accent)]" />
            <h3 className="t-h4 mb-2 text-ink">{r.title}</h3>
            <p className="text-[13px] leading-relaxed text-ink/62">{r.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-sm border border-ink/12 bg-ink/[0.022] p-6">
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-ink/60">
          Where the product deliberately does without it
        </h3>
        <ul className="space-y-2">
          {WHY_AI.boundaries.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[13px] leading-relaxed text-ink/72">
              <span className="text-[color:var(--accent)]" aria-hidden="true">
                →
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
