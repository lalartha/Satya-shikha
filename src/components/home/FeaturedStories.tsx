import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import type { MediaKey } from "@/data/media";

const highlights: {
  title: string;
  excerpt: string;
  mediaKey: MediaKey;
  date: string;
  to: string;
  cta: string;
}[] = [
  {
    title: "26th Shiksha Bikash Alochanachakra in Dahya",
    excerpt:
      "Students, educators, and community members gathered at Jeevan Bikash Higher Secondary School in Dahya to discuss education, research, employment, and child-centered learning.",
    mediaKey: "symposium26",
    date: "November 2026",
    to: "/gallery?category=Press",
    cta: "View Press Coverage",
  },
  {
    title: "Learning Beyond Walls Together",
    excerpt:
      "Outdoor excursions, local stream walks, and community mentorship connect children and youth with nature and shared village life.",
    mediaKey: "communityStream",
    date: "Community Life",
    to: "/our-work#community",
    cta: "Explore Our Work",
  },
  {
    title: "From 2001 to Today: Preserving Our Journey",
    excerpt:
      "Explore archival photographs from early village gatherings, the 2008 Computer Training Centre milestone, and decades of collective community effort.",
    mediaKey: "j4",
    date: "Since 2001",
    to: "/about",
    cta: "Read Our Journey",
  },
];

export function FeaturedStories() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-ngo">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-accent font-medium mb-2">Stories & Updates</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Community Highlights
            </h2>
          </div>
          <Button variant="outline" size="lg" asChild>
            <Link to="/gallery" className="flex items-center gap-2">
              View Photo Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Stories Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Highlight - Large */}
          <Link
            to={highlights[0].to}
            className="group card-ngo overflow-hidden p-0 lg:row-span-2 flex flex-col"
          >
            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden">
              <ResponsiveImage
                mediaKey={highlights[0].mediaKey}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay/95 via-hero-overlay/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <span className="inline-flex items-center gap-2 text-primary-foreground/85 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {highlights[0].date}
                </span>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mb-3">
                  {highlights[0].title}
                </h3>
                <p className="text-primary-foreground/85 leading-relaxed mb-4 text-sm sm:text-base">
                  {highlights[0].excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
                  {highlights[0].cta} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* Other Highlights */}
          {highlights.slice(1).map((story) => (
            <Link
              key={story.title}
              to={story.to}
              className="group card-ngo overflow-hidden p-0 flex flex-col sm:flex-row"
            >
              <div className="relative aspect-[16/10] sm:aspect-auto sm:w-52 flex-shrink-0 overflow-hidden">
                <ResponsiveImage
                  mediaKey={story.mediaKey}
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <Calendar className="w-4 h-4" />
                  {story.date}
                </span>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {story.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  {story.cta} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
