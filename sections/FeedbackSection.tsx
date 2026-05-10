import { FeedbackForm } from "@/components/feedback/FeedbackForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeedbackSection() {
  return (
    <section id="feedback" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Feedback"
          title="Help shape the virtual try-on experience."
          description="Send product feedback, bug reports, or feature ideas directly from the site."
        />
        <div className="mt-10">
          <FeedbackForm />
        </div>
      </div>
    </section>
  );
}
