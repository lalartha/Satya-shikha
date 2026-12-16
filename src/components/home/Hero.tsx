import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-children-learning.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          {...{ fetchpriority: "high" }}
          src={heroImage}
          alt="Children learning together under a tree in Dahya village"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/90 via-hero-overlay/70 to-hero-overlay/50" />
      </div>

      {/* Content */}
      <div className="container-ngo relative z-10 py-20">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-accent/90 text-accent-foreground rounded-full text-sm font-medium mb-6 animate-fade-in-up">
            Since 2001 • Dahya Village, Odisha
          </span>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up animation-delay-100">
            Satya Shikha
            <span className="block text-accent mt-2">Learning, Dignity and Hope</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8 animate-fade-in-up animation-delay-200">
            A grassroots initiative nurturing joyful learning and community values 
            for children in rural Odisha. Where every child's curiosity is celebrated 
            and every dream is given wings.
          </p>
          
          <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-300">
            <Button variant="accent" size="xl" asChild>
              <Link to="/about" className="flex items-center gap-2">
                Our Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/school">Visit the School</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
