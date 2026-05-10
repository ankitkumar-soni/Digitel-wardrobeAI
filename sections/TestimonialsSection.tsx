import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Creator proof"
            title="Fashion operators use visual certainty to move faster."
            description="The experience is designed for creators, stylists, and ecommerce teams that need polished previews before production."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08}>
              <GlassCard className="h-full p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-200 to-violet-400 text-sm font-black text-slate-950">
                      {testimonial.initials}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{testimonial.name}</h3>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </div>
                  </div>
                  <Quote className="h-6 w-6 text-cyan-100/70" aria-hidden="true" />
                </div>
                <div className="mt-5 flex gap-1" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-cyan-100 text-cyan-100" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">“{testimonial.quote}”</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
