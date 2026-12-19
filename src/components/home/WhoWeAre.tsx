import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, Heart } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";

const stats = [
  { number: "500+", label: "Children Engaged", icon: Users },
  { number: "20+", label: "Years of Learning", icon: BookOpen },
  { number: "1", label: "United Community", icon: Heart },
];

export function WhoWeAre() {
  return (
    <section className="section-padding bg-gradient-warm">
      <div className="container-ngo">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative sm:pb-6">
            <div className="relative rounded-xl overflow-hidden shadow-card aspect-[16/10] sm:aspect-[16/11] lg:aspect-[4/3]">
              <ResponsiveImage
                mediaKey="schoolGroup"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full"
              />
            </div>

            {/* Founding Callout: stacked cleanly below on mobile, floating on sm+ */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-5 bg-card rounded-lg border-l-4 border-accent shadow-card px-4 py-3.5 sm:px-5 sm:py-4 w-full sm:w-auto sm:max-w-[260px] flex items-center gap-4 sm:block">
              <p className="font-display text-2xl sm:text-3xl font-bold text-primary sm:hidden flex-shrink-0">
                2001
              </p>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:mb-0.5">
                  Founded in
                </p>
                <p className="hidden sm:block font-display text-3xl font-bold text-primary leading-tight">
                  2001
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                  as Satya Shikha Children's Education Centre
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="eyebrow-label">Who We Are</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              A Village's Dream for Its Children
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                Satya Shikha began in 2001 as a heartfelt response from the people of Dahya village 
                to create a joyful space where children could learn, grow, and dream together. 
                What started as a small gathering under a tree has blossomed into a vibrant 
                community learning center.
              </p>
              <p>
                Led by local volunteers and educators who believe in the power of holistic education, 
                we nurture not just academic skills but values like dignity, curiosity, cooperation, 
                and care for nature. Our approach is simple: every child matters, every question 
                deserves an answer, and every dream is worth pursuing.
              </p>
              <p>
                Today, Satya Shikha continues to be a beacon of hope in rural Odisha, 
                proving that quality education can flourish anywhere when a community 
                comes together with love and purpose.
              </p>
            </div>

            <Button variant="default" size="lg" asChild>
              <Link to="/about">Discover Our Story</Link>
            </Button>
          </div>
        </div>

        {/* Impact Stats — editorial divider strip */}
        <div className="mt-14 md:mt-20 pt-10 md:pt-12 border-t border-border/80">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x sm:divide-border/80">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center sm:flex-col sm:text-center gap-4 sm:gap-2 px-0 sm:px-6 lg:px-10"
              >
                <stat.icon className="w-5 h-5 text-accent flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-3xl md:text-4xl font-bold text-primary leading-tight">
                    {stat.number}
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground font-medium mt-0.5">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
