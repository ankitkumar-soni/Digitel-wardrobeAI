import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StatCard } from "@/components/ui/StatCard";
import { metrics } from "@/lib/site";

const badges = ["Creator Studio", "DTC Fashion", "Styling Teams", "AI Commerce", "Marketplace Ready"];

export function SocialProofSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">Trusted signal</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Built for high-intent fashion teams and creators.</h2>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Conversion improves when shoppers can see the outcome. ClothFit AI brings visual proof into the decision moment.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {metrics.map((metric) => (
                  <StatCard key={metric.label} value={metric.value} label={metric.label} />
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm text-slate-300"
                >
                  <BadgeCheck className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
