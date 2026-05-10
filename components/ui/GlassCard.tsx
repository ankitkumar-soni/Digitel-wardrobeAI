import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  glow?: boolean;
};

export function GlassCard({ children, className, glow = false, ...props }: GlassCardProps) {
  return (
    <div className={cn("glass-panel rounded-2xl", glow && "gradient-border", className)} {...props}>
      {children}
    </div>
  );
}
