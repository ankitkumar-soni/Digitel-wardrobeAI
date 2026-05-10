import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { solutionSteps } from "@/lib/site";

export function SolutionSection() {
  return (
    <section className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-32 bg-cyan-300/5 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="The solution"
            title="A simple upload-to-render workflow for realistic AI fashion visualization."
            description="ClothFit AI turns model and garment images into polished try-on results with a fast, guided experience built for conversion."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {solutionSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <GlassCard glow className="relative h-full p-7">
                  <div className="flex items-start justify-between gap-5">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100 shadow-[0_0_40px_rgba(103,232,249,0.18)]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold text-slate-500">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
                  {index < solutionSteps.length - 1 ? (
                    <ArrowRight className="absolute -right-4 top-1/2 hidden h-8 w-8 text-cyan-100/50 lg:block" aria-hidden="true" />
                  ) : null}
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
