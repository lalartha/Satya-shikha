import { Link } from "react-router-dom";
import { BookOpen, Users, Palette, ArrowRight } from "lucide-react";
import childrenActivities from "@/assets/children-activities.jpg";
import communityGathering from "@/assets/community-gathering.jpg";
import culturalEvent from "@/assets/cultural-event.jpg";

const focusAreas = [
  {
    icon: BookOpen,
    title: "Children's Education & Alternative Learning",
    description: "Joyful, creative learning spaces where children explore reading, writing, mathematics, and life skills through play, stories, and hands-on activities.",
    image: childrenActivities,
    link: "/our-work#learning",
  },
  {
    icon: Users,
    title: "Community Awareness & Values",
    description: "Building awareness around hygiene, environment, social harmony, and ethical living through community gatherings and participatory discussions.",
    image: communityGathering,
    link: "/our-work#community",
  },
  {
    icon: Palette,
    title: "School & Cultural Activities",
    description: "Celebrating local culture through drama, music, art, sports, and festivals that bring the community together and nurture creativity.",
    image: culturalEvent,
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <Link
              key={area.title}
              to={area.link}
              className="group card-ngo overflow-hidden p-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  loading="lazy" decoding="async"
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                    <area.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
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
