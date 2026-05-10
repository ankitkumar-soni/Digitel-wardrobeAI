import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "mx-0 text-left", className)}>
      <div
        className={cn(
          "eyebrow-pill mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]",
          align === "center" && "justify-center"
        )}
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2 className="headline-gradient text-balance text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="luxury-copy mt-5 text-base leading-8 sm:text-lg">{description}</p> : null}
    </div>
  );
}
