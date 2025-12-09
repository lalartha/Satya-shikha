import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Mail, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-ngo">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6">
            <Heart className="w-8 h-8 text-accent" />
          </div>
          
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Be Part of Our Journey
          </h2>
          
          <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
            Whether through volunteering, visiting, or simply spreading the word, 
            there are many ways to support the children of Dahya. Every contribution, 
            big or small, helps nurture a brighter future.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact" className="flex items-center gap-2">
                Get Involved
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/contact" className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Write to Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
