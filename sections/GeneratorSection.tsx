import { VirtualTryOnStudio } from "@/components/generator/VirtualTryOnStudio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GeneratorSection() {
  return (
    <section id="generator" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-x-0 top-10 h-48 bg-[linear-gradient(90deg,transparent,rgba(103,232,249,0.1),rgba(168,85,247,0.08),transparent)] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="AI generator"
            title="Try the virtual wardrobe studio."
            description="A production-ready interface with drag-and-drop uploads, processing states, result preview, compare slider, and HD download action."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <VirtualTryOnStudio />
        </Reveal>
      </div>
    </section>
  );
}
