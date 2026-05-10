import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BenefitsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <SectionHeading
            eyebrow="Outcomes"
            title="Convert uncertainty into fashion confidence."
            description="ClothFit AI gives users a polished way to see what happens next, which is exactly where online fashion often loses momentum."
          />
          <Button href="#generator" size="lg" className="mt-8">
            Generate Your Look
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
