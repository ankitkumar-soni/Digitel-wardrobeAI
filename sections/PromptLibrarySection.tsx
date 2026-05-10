import { PromptLibrary } from "@/components/prompts/PromptLibrary";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PromptLibrarySection() {
  return (
    <section id="prompts" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Prompt library"
          title="Fashion prompts for every image generation mode."
          description="Use polished prompt presets for men, women, kids, ecommerce product shots, runway scenes, and social media content."
        />
        <div className="mt-12">
          <PromptLibrary />
        </div>
      </div>
    </section>
  );
}
