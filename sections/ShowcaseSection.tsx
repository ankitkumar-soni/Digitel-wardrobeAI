import Image from "next/image";
import { ComparisonSlider } from "@/components/generator/ComparisonSlider";
import { Reveal } from "@/components/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const examples = [
  {
    title: "Women Studio Jacket",
    before: "/images/model-before.webp",
    after: "/images/model-after.webp",
    description: "Compare a studio model input against a polished violet jacket try-on with realistic lighting."
  },
  {
    title: "Men Jacket",
    before: "/images/men-jacket-ai-before.webp",
    after: "/images/men-jacket-ai-after.webp",
    description: "Compare an AI male model before and after a premium cyan jacket virtual try-on."
  },
  {
    title: "Kids Jacket",
    before: "/images/kids-jacket-ai-before.webp",
    after: "/images/kids-jacket-ai-after.webp",
    description: "Compare an AI kids fashion model before and after a colorful jacket virtual try-on."
  },
  {
    title: "Product Garment",
    before: "/images/garment-jacket.webp",
    after: "/images/hero-tryon.webp",
    description: "Turn a flat garment reference into a fashion-ready outfit preview for catalog workflows."
  }
];

export function ShowcaseSection() {
  return (
    <section id="showcase" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Before and after"
            title="Inspect the transformation with an interactive comparison slider."
            description="Give users a tactile way to validate garment fit, silhouette, lighting, and final image quality before downloading."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <ComparisonSlider
              beforeSrc="/images/men-jacket-ai-before.webp"
              afterSrc="/images/men-jacket-ai-after.webp"
              beforeAlt="Original AI male model before virtual try-on"
              afterAlt="AI generated male model wearing a cyan jacket"
              unoptimized
            />
          </Reveal>

          <div className="grid gap-4">
            {examples.map((example, index) => (
              <Reveal key={example.title} delay={index * 0.08}>
                <GlassCard className="grid gap-4 p-4 sm:grid-cols-[160px_1fr] sm:items-center">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900">
                      <Image src={example.before} alt={`${example.title} before`} fill sizes="160px" className="object-cover" unoptimized />
                    </div>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900">
                      <Image src={example.after} alt={`${example.title} after`} fill sizes="160px" className="object-cover" unoptimized />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{example.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{example.description}</p>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
