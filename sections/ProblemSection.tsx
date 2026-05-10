import { AlertTriangle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { painPoints } from "@/lib/site";

export function ProblemSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="The friction"
            title="Fashion decisions still happen with too little visual confidence."
            description="Most ecommerce journeys ask shoppers to imagine fit from a flat product image. That uncertainty slows buying, increases returns, and weakens creative direction."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <GlassCard className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-rose-400/10 text-rose-200">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
