import { BenefitsSection } from "@/sections/BenefitsSection";
import { AudienceCollectionsSection } from "@/sections/AudienceCollectionsSection";
import { FAQSection } from "@/sections/FAQSection";
import { FeedbackSection } from "@/sections/FeedbackSection";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { FinalCTASection } from "@/sections/FinalCTASection";
import { GeneratorSection } from "@/sections/GeneratorSection";
import { HeroSection } from "@/sections/HeroSection";
import { HowItWorksSection } from "@/sections/HowItWorksSection";
import { ProblemSection } from "@/sections/ProblemSection";
import { PromptLibrarySection } from "@/sections/PromptLibrarySection";
import { ShowcaseSection } from "@/sections/ShowcaseSection";
import { SocialProofSection } from "@/sections/SocialProofSection";
import { SolutionSection } from "@/sections/SolutionSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <SocialProofSection />
      <AudienceCollectionsSection />
      <PromptLibrarySection />
      <GeneratorSection />
      <FeedbackSection />
      <ShowcaseSection />
      <TestimonialsSection />
      <HowItWorksSection />
      <BenefitsSection />
      <FAQSection />
      <FinalCTASection />
    </main>
  );
}
