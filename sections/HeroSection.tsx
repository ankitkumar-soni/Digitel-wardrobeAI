import Image from "next/image";
import { ArrowRight, CheckCircle2, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/Reveal";
import { trustSignals } from "@/lib/site";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-28">
      <div className="noise-layer pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-16 h-56 bg-[linear-gradient(90deg,transparent,rgba(103,232,249,0.16),rgba(168,85,247,0.13),transparent)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:pb-10">
        <Reveal>
          <div>
            <div className="eyebrow-pill mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI wardrobe visuals for creators and commerce teams
            </div>
            <h1 className="headline-gradient text-balance text-4xl font-extrabold leading-[1.04] sm:text-5xl 2xl:text-6xl">
              Create luxury AI outfit previews before shoppers hesitate.
            </h1>
            <p className="luxury-copy mt-6 max-w-2xl text-lg leading-8 sm:text-xl">
              Upload a model, add a garment, and turn flat product photos into polished try-on visuals with comparison, download, and HD-ready presentation.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#generator" size="lg">
                Try Virtual Try-On
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button href="#showcase" variant="secondary" size="lg">
                <Play className="h-5 w-5" aria-hidden="true" />
                See Before/After
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {trustSignals.map((signal) => (
                <div key={signal} className="premium-text-panel flex items-center gap-2 rounded-2xl px-4 py-3 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                  {signal}
                </div>
              ))}
            </div>

            <p className="mt-6 max-w-xl text-sm font-medium leading-6 text-cyan-100/80">
              Trusted by creators, boutique operators, stylists, and AI-first commerce teams building faster fashion decisions.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-cyan-300/10 blur-3xl" aria-hidden="true" />
            <GlassCard glow className="relative overflow-hidden p-3">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero-tryon-premium.webp"
                  alt="Premium AI virtual try-on preview showing model input, generated result, menswear result, and garment reference"
                  width={1600}
                  height={1000}
                  priority
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[16/10] object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-slate-950/66 p-4 backdrop-blur-xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">AI fit confidence</p>
                      <p className="mt-1 text-xs text-slate-300">Garment mask, pose lock, HD render</p>
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-bold text-cyan-100">94%</span>
                      <span className="pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
