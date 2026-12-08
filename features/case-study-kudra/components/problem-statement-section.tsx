import { SectionHeading } from "@/components/case-study/section-heading";
import { SurfaceCard } from "@/components/case-study/surface-card";
import { AccentCard } from "@/components/case-study/accent-card";
import { BulletList } from "@/components/case-study/bullet-list";
import { COORDINATION_METHODS, COORDINATION_PROBLEMS, MISSING_CONTEXT_ITEMS } from "@/features/case-study-kudra/constants/data";

export function ProblemStatementSection() {
  return (
    <section>
      <SectionHeading
        label="The Operational Problem"
        title="Planned by hand,"
        accent="coordinated by phone"
        sub="Trips were planned manually, and a fleet manager's picture of a moving vehicle came from its driver, one call at a time."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <SurfaceCard>
          <h3 className="mb-5 font-semibold text-ink">How trips were planned and coordinated</h3>
          <BulletList items={COORDINATION_METHODS} />
        </SurfaceCard>
        <SurfaceCard>
          <h3 className="mb-5 font-semibold text-ink">What this created</h3>
          <BulletList items={COORDINATION_PROBLEMS} />
        </SurfaceCard>
      </div>
      <AccentCard className="mt-6">
        <h3 className="mb-4 font-semibold text-ink">
          Vehicles were moving without operational context.
        </h3>
        <p className="mb-4 text-[13px] leading-relaxed text-ink/70">Teams could not easily identify:</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {MISSING_CONTEXT_ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-sm border border-ink/12 bg-ink/[0.035] p-3 text-[13px] text-ink/70"
            >
              <span className="text-[color:var(--accent)]">✦</span> {item}
            </div>
          ))}
        </div>
      </AccentCard>
    </section>
  );
}
