"use client";

import { ArrowLeftRight } from "lucide-react";
import { useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/utils";

type ComparisonSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
  priority?: boolean;
  unoptimized?: boolean;
};

export function ComparisonSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  className,
  priority = false,
  unoptimized = false
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(56);

  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950", className)}>
      <div className="relative aspect-[4/5] min-h-[360px]">
        <SmartImage
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, 44vw"
          className="object-cover"
          priority={priority}
          unoptimized={unoptimized}
        />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
          <SmartImage
            src={afterSrc}
            alt={afterAlt}
            fill
            sizes="(max-width: 768px) 100vw, 44vw"
            className="object-cover"
            priority={priority}
            unoptimized={unoptimized}
          />
        </div>
        <div className="absolute inset-x-4 top-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-white">
          <span className="rounded-full bg-slate-950/70 px-3 py-1 backdrop-blur">AI result</span>
          <span className="rounded-full bg-slate-950/70 px-3 py-1 backdrop-blur">Original</span>
        </div>
        <div
          className="absolute inset-y-0 w-px bg-cyan-100 shadow-[0_0_24px_rgba(103,232,249,0.9)]"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/60 bg-slate-950/80 shadow-[0_0_34px_rgba(103,232,249,0.55)] backdrop-blur">
            <ArrowLeftRight className="h-5 w-5 text-cyan-100" aria-hidden="true" />
          </div>
        </div>
        <input
          type="range"
          min="8"
          max="92"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare before and after try-on images"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
