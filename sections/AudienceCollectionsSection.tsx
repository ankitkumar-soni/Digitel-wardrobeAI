import Image from "next/image";
import { ArrowRight, CheckCircle2, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { audienceCollections } from "@/lib/site";
import { cn } from "@/lib/utils";

export function AudienceCollectionsSection() {
  return (
    <section id="collections" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Image generation collections"
          title="Separate try-on flows for men, women, and kids."
          description="Choose a clothing category, preview outfit styles, then jump into the AI generator with a clear shopping use case."
        />

        <div className="mt-12 grid gap-6">
          {audienceCollections.map((collection, index) => {
            const Icon = collection.icon;

            return (
              <GlassCard
                key={collection.id}
                glow
                className={cn(
                  "overflow-hidden p-4 sm:p-5 lg:p-6",
                  index % 2 === 1 && "lg:[&_.collection-grid]:grid-cols-[0.95fr_1.05fr]"
                )}
              >
                <div className="collection-grid grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                  <div className={cn("relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br", collection.accent)}>
                    <div className="relative aspect-[16/11] min-h-[320px]">
                      <Image
                        src={collection.image}
                        alt={collection.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/86 via-slate-950/18 to-transparent" />
                      <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-slate-950/66 p-4 backdrop-blur-xl">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold text-white">{collection.title}</p>
                            <p className="mt-1 text-xs text-slate-400">Category model, garment upload, AI result</p>
                          </div>
                          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={cn(index % 2 === 1 && "lg:-order-1")}>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
                      <WandSparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {collection.eyebrow}
                    </div>
                    <h3 className="text-balance text-3xl font-semibold text-white sm:text-4xl">{collection.title}</h3>
                    <p className="mt-4 text-base leading-8 text-slate-300">{collection.description}</p>

                    <div className="mt-6 grid gap-3">
                      {collection.clothing.map((item) => (
                        <div key={item.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <div className="flex gap-3">
                            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
                            <div>
                              <p className="font-semibold text-white">{item.name}</p>
                              <p className="mt-1 text-sm leading-6 text-slate-400">{item.detail}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Button href="#generator" size="lg" className="mt-7">
                      {collection.cta}
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
