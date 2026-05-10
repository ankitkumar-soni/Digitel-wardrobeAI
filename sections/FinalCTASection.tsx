import { ArrowRight, TimerReset } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";

export function FinalCTASection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-cyan-200/20 bg-[linear-gradient(135deg,rgba(103,232,249,0.18),rgba(168,85,247,0.14),rgba(15,23,42,0.78))] p-8 text-center shadow-[0_0_90px_rgba(103,232,249,0.14)] sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(90deg,transparent,rgba(103,232,249,0.18),rgba(168,85,247,0.16),transparent)] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl">
            <div className="eyebrow-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
              <TimerReset className="h-4 w-4" aria-hidden="true" />
              Early creator access is opening now
            </div>
            <h2 className="headline-gradient text-balance text-4xl font-extrabold leading-tight sm:text-5xl">
              Launch your next outfit preview with AI-level polish.
            </h2>
            <p className="luxury-copy mt-5 text-base leading-8">
              Turn every upload into a premium visual decision point with realistic try-on results, comparison tools, and instant downloads.
            </p>
            <Button href="#generator" size="lg" className="mt-8">
              Generate Your AI Outfit Now
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <p className="mt-5 text-sm text-slate-400">Launch-ready interface. Demo mode included. API integration path built in.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
