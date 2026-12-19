import { Link } from "react-router-dom";
import { BookOpen, Users, Palette, ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import type { MediaKey } from "@/data/media";

const focusAreas: {
  icon: typeof BookOpen;
  title: string;
  description: string;
  mediaKey: MediaKey;
  link: string;
}[] = [
  {
    icon: BookOpen,
    title: "Children's Education & Alternative Learning",
    description:
      "Joyful, creative learning spaces where children explore reading, writing, mathematics, and life skills through play, stories, and hands-on activities.",
    mediaKey: "classroomLearning",
    link: "/our-work#learning",
  },
  {
    icon: Users,
    title: "Community Awareness & Values",
    description:
      "Building awareness around hygiene, environment, women's participation, and ethical living through community gatherings and participatory discussions.",
    mediaKey: "nariShaktiWorkshop",
    link: "/our-work#community",
  },
  {
    icon: Palette,
    title: "School & Cultural Activities",
    description:
      "Celebrating local culture through drama, music, art, sports, and community programmes that bring families together and nurture creativity.",
    mediaKey: "stageGuests",
    link: "/our-work#culture",
  },
];

export function FocusAreas() {
  return (
    <section className="section-padding bg-background">
      <div className="container-ngo">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="eyebrow-label">What We Do</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Focus Areas
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From classroom learning to community gatherings, we create spaces where 
            children and families grow together in knowledge, values, and joy.
          </p>
        </div>

        {/* Cards Grid — clean unobstructed documentary photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {focusAreas.map((area) => (
            <Link
              key={area.title}
              to={area.link}
              className="group flex flex-col h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {/* Unobstructed Image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted mb-5 shadow-soft">
                <ResponsiveImage
                  mediaKey={area.mediaKey}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-[0.1em] mb-2">
                  <area.icon className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  <span>Focus Area</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground leading-snug mb-3 md:min-h-[3.5rem] flex items-start group-hover:text-primary transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-[15px] leading-relaxed mb-5 flex-1">
                  {area.description}
                </p>
                <div className="mt-auto pt-3.5 border-t border-border/80">
                  <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
