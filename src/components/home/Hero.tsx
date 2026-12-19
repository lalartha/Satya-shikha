import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";

export function Hero() {
  return (
    <section className="relative min-h-[78vh] sm:min-h-[85vh] lg:min-h-[88vh] flex items-start sm:items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          mediaKey="communityGathering"
          sizes="100vw"
          priority
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-hero-overlay/90 via-hero-overlay/75 to-hero-overlay/50 sm:bg-gradient-to-r sm:from-hero-overlay/90 sm:via-hero-overlay/75 sm:to-hero-overlay/45" />
      </div>

      {/* Content */}
      <div className="container-ngo relative z-10 pt-12 pb-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent mb-4 sm:mb-5">
            Since 2001 &bull; Dahya Village, Odisha
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary-foreground leading-[1.12] mb-5 sm:mb-6">
            Satya Shikha
            <span className="block text-accent font-medium mt-1.5 sm:mt-2 text-3xl sm:text-4xl lg:text-[2.75rem]">
              Learning, Dignity and Hope
            </span>
          </h1>

          <p className="text-base sm:text-lg text-primary-foreground/90 leading-relaxed mb-8 max-w-xl">
            A grassroots initiative nurturing joyful learning and community values 
            for children in rural Odisha. Where every child's curiosity is celebrated 
            and every dream is given wings.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 max-w-xs sm:max-w-none">
            <Button variant="accent" size="xl" className="w-full sm:w-auto" asChild>
              <Link to="/about" className="flex items-center justify-center gap-2">
                Our Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button
              variant="heroOutline"
              size="xl"
              className="w-full sm:w-auto bg-hero-overlay/40 backdrop-blur-[2px] sm:bg-transparent sm:backdrop-blur-0"
              asChild
            >
              <Link to="/school" className="flex items-center justify-center">
                Visit the School
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
