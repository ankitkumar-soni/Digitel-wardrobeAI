import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { features } from "@/lib/site";

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Premium toolkit"
            title="Everything a modern AI wardrobe experience needs."
            description="Built around the workflows that matter: upload, generate, compare, iterate, and download in a clean responsive interface."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 0.035}>
                <GlassCard className="group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-cyan-100 transition group-hover:bg-cyan-200/10 group-hover:shadow-[0_0_34px_rgba(103,232,249,0.2)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
