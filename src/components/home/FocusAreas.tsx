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
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-accent font-medium mb-2">What We Do</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Focus Areas
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From classroom learning to community gatherings, we create spaces where 
            children and families grow together in knowledge, values, and joy.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {focusAreas.map((area) => (
            <Link
              key={area.title}
              to={area.link}
              className="group card-ngo overflow-hidden p-0 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResponsiveImage
                  mediaKey={area.mediaKey}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-sm">
                    <area.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                  {area.description}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
