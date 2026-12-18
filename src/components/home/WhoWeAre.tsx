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
          <div className="relative pb-6 sm:pb-8">
            <div className="relative rounded-3xl overflow-hidden shadow-hover aspect-[16/10] sm:aspect-[16/11] lg:aspect-[4/3]">
              <ResponsiveImage
                mediaKey="schoolGroup"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay/30 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute bottom-0 right-3 sm:right-6 bg-card rounded-2xl shadow-card p-4 sm:p-6 max-w-[235px] sm:max-w-[270px] border border-border/50">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">Founded in</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-primary">2001</p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                as Satya Shikha Children's Education Centre
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-accent font-medium mb-2">Who We Are</span>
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

        {/* Impact Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 md:mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="card-ngo flex items-center gap-4 p-6"
            >
              <div className="w-14 h-14 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-primary">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
