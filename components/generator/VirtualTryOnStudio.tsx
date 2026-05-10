"use client";

import { Download, Loader2, Sparkles, WandSparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { ComparisonSlider } from "@/components/generator/ComparisonSlider";
import { UploadBox } from "@/components/generator/UploadBox";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

const demoBefore = "/images/model-before.webp";
const demoAfter = "/images/model-after.webp";
const demoGarment = "/images/garment-jacket.webp";

type GenerationState = "idle" | "processing" | "done";
type GenerationMode = "demo" | "provider";
type TryOnResponse = {
  resultUrl?: string;
  mode?: GenerationMode;
  message?: string;
};

export function VirtualTryOnStudio() {
  const [modelFile, setModelFile] = useState<File | null>(null);
  const [garmentFile, setGarmentFile] = useState<File | null>(null);
  const [modelPreview, setModelPreview] = useState<string | null>(demoBefore);
  const [garmentPreview, setGarmentPreview] = useState<string | null>(demoGarment);
  const [state, setState] = useState<GenerationState>("idle");
  const [mode, setMode] = useState<GenerationMode>("demo");
  const [resultUrl, setResultUrl] = useState(demoAfter);
  const [generationPrompt, setGenerationPrompt] = useState(
    "Stylish fashion model wearing premium outfit, ultra realistic fashion photography, studio lighting with soft shadows, high detail fabric texture, luxury editorial style"
  );
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (modelPreview?.startsWith("blob:")) URL.revokeObjectURL(modelPreview);
      if (garmentPreview?.startsWith("blob:")) URL.revokeObjectURL(garmentPreview);
    };
  }, [modelPreview, garmentPreview]);

  useEffect(() => {
    function updatePrompt(event: Event) {
      const nextPrompt = (event as CustomEvent<string>).detail;
      if (typeof nextPrompt === "string" && nextPrompt.trim()) {
        setGenerationPrompt(nextPrompt);
        setState("idle");
      }
    }

    window.addEventListener("clothfit:set-prompt", updatePrompt);
    return () => window.removeEventListener("clothfit:set-prompt", updatePrompt);
  }, []);

  const canGenerate = useMemo(() => Boolean(modelPreview && garmentPreview) && state !== "processing", [garmentPreview, modelPreview, state]);

  function updateModel(file: File | null) {
    if (modelPreview?.startsWith("blob:")) URL.revokeObjectURL(modelPreview);
    setModelFile(file);
    setModelPreview(file ? URL.createObjectURL(file) : demoBefore);
    setState("idle");
  }

  function updateGarment(file: File | null) {
    if (garmentPreview?.startsWith("blob:")) URL.revokeObjectURL(garmentPreview);
    setGarmentFile(file);
    setGarmentPreview(file ? URL.createObjectURL(file) : demoGarment);
    setState("idle");
  }

  async function generateTryOn() {
    if (!canGenerate) return;

    setError(null);
    setState("processing");

    try {
      if (modelFile && garmentFile) {
        const body = new FormData();
        body.append("model", modelFile);
        body.append("garment", garmentFile);
        body.append("prompt", generationPrompt);

        const response = await fetch("/api/virtual-try-on", {
          method: "POST",
          body
        });

        if (!response.ok) {
          throw new Error("The try-on API could not process these images.");
        }

        const data = (await response.json()) as TryOnResponse;
        setResultUrl(data.resultUrl ?? demoAfter);
        setMode(data.mode ?? "demo");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1900));
        setResultUrl(demoAfter);
        setMode("demo");
      }

      setState("done");
      window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong while generating the outfit.");
      setResultUrl(demoAfter);
      setState("done");
      window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
    }
  }

  return (
    <GlassCard glow className="overflow-hidden p-4 sm:p-5 lg:p-6">
      <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <UploadBox
              title="Model image"
              description="Upload a clean portrait or full-body photo."
              file={modelFile}
              previewUrl={modelPreview}
              onFile={updateModel}
            />
            <UploadBox
              title="Clothing image"
              description="Add a product shot or flat lay garment image."
              file={garmentFile}
              previewUrl={garmentPreview}
              onFile={updateGarment}
            />
          </div>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Image generation prompt
            <textarea
              value={generationPrompt}
              onChange={(event) => {
                setGenerationPrompt(event.target.value);
                setState("idle");
              }}
              rows={5}
              className="resize-none rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50 focus:ring-4 focus:ring-cyan-200/10"
              placeholder="Choose a prompt from the Prompt Library or write your own fashion image generation prompt."
            />
            <span className="text-xs font-normal leading-5 text-slate-500">Pick a preset in the Prompt Library or edit this prompt before generating.</span>
          </label>

          <Button type="button" size="lg" className="w-full" disabled={!canGenerate} onClick={generateTryOn}>
            {state === "processing" ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                Processing AI Try-On
              </>
            ) : (
              <>
                <WandSparkles className="h-5 w-5" aria-hidden="true" />
                Generate AI Outfit
              </>
            )}
          </Button>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">AI processing queue</p>
                <p className="text-xs text-slate-400">Pose lock, garment mask, fabric render, HD polish</p>
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              {["Identity alignment", "Garment transfer", "Lighting harmonization"].map((item, index) => (
                <div key={item} className="h-2 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-200 to-violet-400"
                    animate={{ width: state === "processing" || state === "done" ? `${82 - index * 18}%` : "24%" }}
                    transition={{ duration: 0.8, delay: index * 0.08 }}
                  />
                </div>
              ))}
            </div>
            {error ? <p className="mt-3 text-xs text-amber-200">{error}</p> : null}
          </div>
        </div>

        <div className="relative" ref={resultRef}>
          {state === "processing" ? (
            <div className="absolute inset-4 z-10 flex flex-col items-center justify-center rounded-2xl border border-cyan-200/20 bg-slate-950/72 text-center backdrop-blur-xl">
              <Loader2 className="h-10 w-10 animate-spin text-cyan-100" aria-hidden="true" />
              <p className="mt-4 text-lg font-semibold text-white">Generating AI fashion image</p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-300">The image model is blending the uploaded person and garment into one realistic try-on result.</p>
            </div>
          ) : null}

          <ComparisonSlider
            beforeSrc={modelPreview ?? demoBefore}
            afterSrc={resultUrl}
            beforeAlt="Original model upload preview"
            afterAlt="AI virtual try-on generated result"
            className="h-full"
            priority
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                {state === "done" ? (mode === "provider" ? "AI image result ready" : "Demo result ready") : "Demo result preview"}
              </p>
              <p className="text-xs text-slate-400">Compare the source image against the generated try-on output.</p>
            </div>
            <a
              href={resultUrl}
              download="clothfit-ai-try-on.webp"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.06] px-5 text-sm font-semibold text-white transition hover:border-cyan-200/40 hover:bg-white/[0.1]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download HD
            </a>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
