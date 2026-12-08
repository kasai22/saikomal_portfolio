import { SectionHeading } from "@/components/case-study/section-heading";
import { HoverTile } from "@/components/case-study/hover-tile";
import { ARCHITECTURE_MODULES } from "@/features/case-study-kudra/constants/data";

export function InformationArchitectureSection() {
  return (
    <section>
      <SectionHeading label="Scope" title="What the platform" accent="covers" />
      <p className="mb-8 max-w-2xl text-ink/65">
        Eight modules, each owning one part of the operation. Trip planning and live vehicle
        monitoring — the two workflows that replaced the phone — sit closest to hand.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {ARCHITECTURE_MODULES.map((m) => (
          <HoverTile key={m.module} icon={m.icon} title={m.module} description={m.desc} />
        ))}
      </div>
    </section>
  );
}
