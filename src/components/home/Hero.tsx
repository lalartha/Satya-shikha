import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";

export function Hero() {
  return (
    <section className="relative min-h-[78vh] sm:min-h-[85vh] lg:min-h-[88vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          mediaKey="communityGathering"
          sizes="100vw"
          priority
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/90 via-hero-overlay/75 to-hero-overlay/45" />
      </div>

      {/* Content */}
      <div className="container-ngo relative z-10 py-16 sm:py-20 pb-24">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-accent/95 text-accent-foreground rounded-full text-xs sm:text-sm font-medium mb-5 sm:mb-6">
            Since 2001 • Dahya Village, Odisha
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground leading-tight mb-5 sm:mb-6">
            Satya Shikha
            <span className="block text-accent mt-2">Learning, Dignity and Hope</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8">
            A grassroots initiative nurturing joyful learning and community values 
            for children in rural Odisha. Where every child's curiosity is celebrated 
            and every dream is given wings.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <Button variant="accent" size="xl" className="w-full sm:w-auto" asChild>
              <Link to="/about" className="flex items-center justify-center gap-2">
                Our Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" className="w-full sm:w-auto" asChild>
              <Link to="/school" className="flex items-center justify-center">
                Visit the School
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-float"
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
