import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutionSteps } from "@/lib/site";

export function HowItWorksSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three focused steps from upload to generated outfit."
            description="The workflow stays frictionless: no complex prompt chains, no manual masking, no visual guesswork."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {solutionSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <GlassCard className="relative h-full overflow-hidden p-7">
                  <div className="absolute right-5 top-5 text-7xl font-black text-white/[0.04]" aria-hidden="true">
                    {index + 1}
                  </div>
                  <div className="relative">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
                    <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-cyan-100">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Optimized for fast decisions
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
