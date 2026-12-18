import { cn } from "@/lib/utils";
import { MEDIA, type MediaKey } from "@/data/media";

interface ResponsiveImageProps {
  mediaKey: MediaKey;
  sizes?: string;
  priority?: boolean;
  className?: string;
  objectFit?: "cover" | "contain";
  useFullSrc?: boolean;
}

export function ResponsiveImage({
  mediaKey,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  className,
  objectFit = "cover",
  useFullSrc = false,
}: ResponsiveImageProps) {
  const item = MEDIA[mediaKey];

  return (
    <img
      src={useFullSrc ? item.fullSrc : item.src}
      srcSet={useFullSrc ? undefined : item.srcSet}
      sizes={useFullSrc ? undefined : sizes}
      width={item.width}
      height={item.height}
      alt={item.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...(priority ? { fetchpriority: "high" } : {})}
      style={{ objectPosition: item.objectPosition ?? "center center" }}
      className={cn(
        objectFit === "contain" ? "object-contain" : "object-cover",
        className
      )}
    />
  );
}
