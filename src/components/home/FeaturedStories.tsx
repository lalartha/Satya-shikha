import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import childrenPortrait from "@/assets/children-portrait.jpg";
import childrenActivities from "@/assets/children-activities.jpg";
import culturalEvent from "@/assets/cultural-event.jpg";

const stories = [
  {
    title: "A Day in the Life at Satya Shikha",
    excerpt: "From morning prayers to evening games, discover how our children spend their days learning, playing, and growing together in the village.",
    image: childrenPortrait,
    date: "December 2024",
    featured: true,
  },
  {
    title: "Art From the Heart",
    excerpt: "Our annual art exhibition showcased the incredible creativity of our children. Paintings, crafts, and sculptures that tell stories of their dreams.",
    image: childrenActivities,
    date: "November 2024",
    featured: false,
  },
  {
    title: "Celebrating Nuakhai Together",
    excerpt: "The harvest festival brought the whole village together. Children performed traditional dances and shared in the community feast.",
    image: culturalEvent,
    date: "September 2024",
    featured: false,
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
              Featured Stories
            </h2>
          </div>
          <Button variant="outline" size="lg" asChild>
            <Link to="/gallery" className="flex items-center gap-2">
              View All Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Stories Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Story - Large */}
          <Link to="/gallery" className="group card-ngo overflow-hidden p-0 lg:row-span-2">
            <div className="relative h-64 lg:h-full overflow-hidden">
              <img
                loading="lazy" decoding="async"
                src={stories[0].image}
                alt={stories[0].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay via-hero-overlay/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <span className="inline-flex items-center gap-2 text-primary-foreground/80 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {stories[0].date}
                </span>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mb-3">
                  {stories[0].title}
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed mb-4">
                  {stories[0].excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
                  Read Story <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* Other Stories */}
          {stories.slice(1).map((story, index) => (
            <Link
              key={story.title}
              to="/gallery"
              className="group card-ngo overflow-hidden p-0 flex flex-col sm:flex-row"
            >
              <div className="relative h-48 sm:h-auto sm:w-48 flex-shrink-0 overflow-hidden">
                <img
                  loading="lazy" decoding="async"
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
                <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2">
                  {story.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
