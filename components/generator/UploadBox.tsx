"use client";

import { ImagePlus, UploadCloud, X } from "lucide-react";
import type { ChangeEvent, DragEvent } from "react";
import { useId, useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { formatFileSize } from "@/lib/utils";

type UploadBoxProps = {
  title: string;
  description: string;
  file: File | null;
  previewUrl: string | null;
  onFile: (file: File | null) => void;
};

export function UploadBox({ title, description, file, previewUrl, onFile }: UploadBoxProps) {
  const id = useId();
  const [dragging, setDragging] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] ?? null;
    onFile(nextFile);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    const nextFile = event.dataTransfer.files?.[0] ?? null;
    if (nextFile?.type.startsWith("image/")) {
      onFile(nextFile);
    }
  }

  return (
    <label
      htmlFor={id}
      onDragEnter={() => setDragging(true)}
      onDragLeave={() => setDragging(false)}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="group relative block min-h-[270px] cursor-pointer overflow-hidden rounded-2xl border border-dashed border-cyan-200/25 bg-slate-950/50 p-4 transition duration-300 hover:border-cyan-200/50 hover:bg-cyan-200/[0.04]"
    >
      <input id={id} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={handleFileChange} />

      {previewUrl ? (
        <div className="relative h-full min-h-[238px] overflow-hidden rounded-2xl">
          <SmartImage src={previewUrl} alt={`${title} preview`} fill sizes="(max-width: 768px) 100vw, 32vw" className="object-contain" />
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              onFile(null);
            }}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-slate-950/70 text-white backdrop-blur transition hover:bg-white/15"
            aria-label={`Remove ${title}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 to-transparent p-4">
            <p className="text-sm font-semibold text-white">{file?.name ?? "Preview image"}</p>
            {file ? <p className="mt-1 text-xs text-slate-400">{formatFileSize(file.size)}</p> : null}
          </div>
        </div>
      ) : (
        <div className="flex h-full min-h-[238px] flex-col items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] p-6 text-center">
          <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-cyan-200/10 text-cyan-100 shadow-[0_0_40px_rgba(103,232,249,0.18)] transition group-hover:scale-105">
            {dragging ? <UploadCloud className="h-7 w-7" aria-hidden="true" /> : <ImagePlus className="h-7 w-7" aria-hidden="true" />}
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">{description}</p>
          <span className="mt-5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
            Drop or browse
          </span>
        </div>
      )}
    </label>
  );
}
