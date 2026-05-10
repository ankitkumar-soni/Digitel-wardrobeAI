"use client";

import { Check, Clipboard, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  fashionPromptCategories,
  masterStyleSettings,
  negativePrompt,
  qualityBoosters,
  universalPromptTemplates
} from "@/lib/site";
import { cn } from "@/lib/utils";

function buildPrompt(prompt: string) {
  return `${prompt}, ${masterStyleSettings.join(", ")}, ${qualityBoosters.slice(0, 8).join(", ")}. Negative prompt: ${negativePrompt}`;
}

export function PromptLibrary() {
  const [activeCategory, setActiveCategory] = useState(fashionPromptCategories[0]?.id ?? "");
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  const selectedCategory = useMemo(
    () => fashionPromptCategories.find((category) => category.id === activeCategory) ?? fashionPromptCategories[0],
    [activeCategory]
  );

  async function copyPrompt(name: string, prompt: string) {
    await navigator.clipboard.writeText(buildPrompt(prompt));
    setCopiedPrompt(name);
    window.setTimeout(() => setCopiedPrompt(null), 1800);
  }

  function applyPrompt(prompt: string) {
    const detail = buildPrompt(prompt);
    window.dispatchEvent(new CustomEvent("clothfit:set-prompt", { detail }));
    document.querySelector("#generator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="grid gap-6">
      <GlassCard className="p-4 sm:p-5">
        <div className="flex gap-3 overflow-x-auto pb-1">
          {fashionPromptCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "shrink-0 rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                activeCategory === category.id
                  ? "border-cyan-200/50 bg-cyan-200/14 text-cyan-50"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-200/30 hover:text-white"
              )}
            >
              {category.title}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="grid gap-4 self-start">
          <GlassCard className="p-5">
            <h3 className="text-lg font-semibold text-white">Master style settings</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {masterStyleSettings.map((setting) => (
                <span key={setting} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">
                  {setting}
                </span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <h3 className="text-lg font-semibold text-white">Universal templates</h3>
            <div className="mt-4 grid gap-3">
              {universalPromptTemplates.map((template) => (
                <div key={template.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-sm font-semibold text-cyan-100">{template.title}</p>
                  <p className="mt-2 text-xs leading-6 text-slate-400">{template.prompt}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <h3 className="text-lg font-semibold text-white">Negative prompt</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">{negativePrompt}</p>
          </GlassCard>
        </div>

        <GlassCard glow className="p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">{selectedCategory?.title}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Ready-to-use prompt presets</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">{selectedCategory?.description}</p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100">
              <WandSparkles className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-6 grid gap-4">
            {selectedCategory?.prompts.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-white">{item.name}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{item.prompt}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => copyPrompt(item.name, item.prompt)}
                      className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
                      aria-label={`Copy ${item.name} prompt`}
                      title={`Copy ${item.name} prompt`}
                    >
                      {copiedPrompt === item.name ? <Check className="h-4 w-4" aria-hidden="true" /> : <Clipboard className="h-4 w-4" aria-hidden="true" />}
                    </button>
                    <Button type="button" variant="secondary" size="sm" onClick={() => applyPrompt(item.prompt)}>
                      Use Prompt
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
