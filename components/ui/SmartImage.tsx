/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { cn } from "@/lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
  unoptimized?: boolean;
};

function isRuntimeImage(src: string) {
  return src.startsWith("blob:") || src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://");
}

export function SmartImage({ src, alt, className, sizes, fill = false, priority = false, width, height, unoptimized = false }: SmartImageProps) {
  if (isRuntimeImage(src)) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn(fill && "absolute inset-0 h-full w-full", className)}
      />
    );
  }

  if (fill) {
    return <Image src={src} alt={alt} fill sizes={sizes} className={className} priority={priority} unoptimized={unoptimized} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 1200}
      height={height ?? 900}
      sizes={sizes}
      className={className}
      priority={priority}
      unoptimized={unoptimized}
    />
  );
}
