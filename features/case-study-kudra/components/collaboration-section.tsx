import { SectionHeading } from "@/components/case-study/section-heading";
import { SurfaceCard } from "@/components/case-study/surface-card";
import { COLLABORATORS } from "@/features/case-study-kudra/constants/data";

/** Who the product was built with, and what each group contributed. */
export function CollaborationSection() {
  return (
    <section>
      <SectionHeading
        label="Collaboration & Delivery"
        title="Built with the operation,"
        accent="not just for it"
        sub="Field research set the requirements, operations experts kept them honest, and engineering built the platform from the workflows and designs."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {COLLABORATORS.map((c) => (
          <SurfaceCard key={c.who} className="p-5 md:p-6">
            <div className="mb-4 h-0.5 w-8 rounded-full bg-[color:var(--accent)]" />
            <h3 className="t-h4 mb-2 text-ink">{c.who}</h3>
            <p className="text-[13px] leading-relaxed text-ink/65">{c.role}</p>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}
