import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
  meta?: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onIndexChange: (nextIndex: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onIndexChange,
}: ImageLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const total = items.length;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && total > 1 && activeIndex !== null) {
        e.preventDefault();
        onIndexChange((activeIndex - 1 + total) % total);
      } else if (e.key === "ArrowRight" && total > 1 && activeIndex !== null) {
        e.preventDefault();
        onIndexChange((activeIndex + 1) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, total, onClose, onIndexChange]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onIndexChange((activeIndex - 1 + total) % total);
  };
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onIndexChange((activeIndex + 1) % total);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt}
      className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-between gap-4 text-white mb-2 sm:mb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          {current.meta && (
            <p className="text-xs sm:text-sm text-accent font-medium truncate">
              {current.meta}
            </p>
          )}
          <p className="text-sm sm:text-base font-medium truncate">
            {current.caption || current.alt}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {total > 1 && (
            <span className="text-xs sm:text-sm text-white/75 tabular-nums px-2">
              {activeIndex + 1} / {total}
            </span>
          )}
          <Button
            ref={closeButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close image preview"
            className="text-white hover:bg-white/20 hover:text-white h-11 w-11"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 w-full max-w-6xl flex items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handlePrev}
            aria-label="Previous image"
            className="absolute left-1 sm:left-3 z-10 h-11 w-11 rounded-full bg-black/60 text-white hover:bg-black/80 hover:text-white border border-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          className="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
        />

        {total > 1 && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleNext}
            aria-label="Next image"
            className="absolute right-1 sm:right-3 z-10 h-11 w-11 rounded-full bg-black/60 text-white hover:bg-black/80 hover:text-white border border-white/20"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        )}
      </div>

      {/* Bottom Controls Hint */}
      {total > 1 && (
        <p className="mt-3 text-xs text-white/60 text-center">
          Use Left/Right arrow keys to browse or press Escape to close
        </p>
      )}
    </div>
  );
}
