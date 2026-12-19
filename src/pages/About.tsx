import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Lightbulb, Users, Leaf, Palette, BookOpen, ArrowRight, Newspaper } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import type { MediaKey } from "@/data/media";

const timelineEvents: {
  year: string;
  title: string;
  description: string;
  mediaKey: MediaKey;
  caption: string;
}[] = [
  {
    year: "2001",
    title: "The Beginning",
    description:
      "Satya Shikha Children's Education Centre was launched by a group of passionate local educators and volunteers in Dahya village. Around 56 children joined in the first days, gathering under trees and in community spaces to learn.",
    mediaKey: "j2",
    caption: "Archival photograph from early community gatherings in Dahya",
  },
  {
    year: "2001–2003",
    title: "Taking Root",
    description:
      "The initiative grew organically as more families recognized the value of joyful, community-based learning. Local volunteers dedicated their time to teaching reading, writing, and values to children of all ages.",
    mediaKey: "j6",
    caption: "Archival group photograph of families and children from the early years",
  },
  {
    year: "2003–2012",
    title: "Growing Together",
    description:
      "Satya Shikha evolved into a broader community learning space. Alongside children's education, the Satyashikha Computer Training Centre was established on 1st January, 2008 in Dahya (managed by SHEVAM) to support youth learning and skills.",
    mediaKey: "j5",
    caption: "Satyashikha Computer Training Centre — Estd. 1st January, 2008",
  },
  {
    year: "2012–Present",
    title: "A Living Classroom",
    description:
      "The initiative has matured into a community-rooted learning center with regular classes, cultural gatherings, and annual education development symposiums in Dahya.",
    mediaKey: "j3",
    caption: "Archival photograph of a ceremonial lamp lighting at a community programme",
  },
];

const values = [
  {
    icon: Heart,
    title: "Dignity",
    description: "Every child is treated with respect and their unique potential is recognized and nurtured.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description: "We encourage questions, exploration, and the joy of discovering new things.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Learning happens together. We build connections between children, families, and the village.",
  },
  {
    icon: Palette,
    title: "Creativity",
    description: "Art, music, drama, and play are integral to how we learn and express ourselves.",
  },
  {
    icon: BookOpen,
    title: "Local Culture",
    description: "We celebrate and preserve the rich traditions, language, and heritage of our region.",
  },
  {
    icon: Leaf,
    title: "Environment",
    description: "Children learn to care for nature and understand their connection to the land.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResponsiveImage
            mediaKey="j4"
            sizes="100vw"
            priority
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/95 via-hero-overlay/85 to-hero-overlay/65" />
        </div>

        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent mb-4">
              Our Story
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-[1.14] mb-5">
              The Journey of Satya Shikha
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/90 leading-relaxed">
              From a dream shared by a few dedicated individuals to a vibrant community 
              learning center — this is the story of how a village came together to 
              give its children the gift of education and hope.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Community's Promise to Its Children
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  In the heart of Dahya village, nestled in the Boudh district of Odisha, 
                  a quiet revolution began in 2001. It wasn't about grand buildings or 
                  expensive resources — it was about the simple belief that every child 
                  deserves to learn, to dream, and to grow with dignity.
                </p>
                <p>
                  Satya Shikha — meaning "True Education" — emerged from the collective 
                  will of local people who loved teaching and believed in the transformative 
                  power of knowledge. They gathered children under the shade of trees, 
                  in community halls, wherever space allowed, and began teaching with 
                  whatever materials they had.
                </p>
                <p>
                  What started with a handful of volunteers and about 56 eager children 
                  has evolved over more than two decades into a living, breathing center 
                  of learning that continues to touch lives every day.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-card aspect-[16/10]">
                <ResponsiveImage
                  mediaKey="j1"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full"
                />
              </div>
              <p className="font-display italic text-xs text-muted-foreground mt-3 text-center">
                Archival photograph: women and community members at an early gathering
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted">
        <div className="container-ngo">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-accent font-medium mb-2">Our Journey</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              From 2001 to Now
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 -translate-x-1/2" />

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 mt-2 ring-4 ring-background" />

                  {/* Content */}
                  <div
                    className={`ml-10 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full mb-3">
                      {event.year}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Archival Photo */}
                  <div
                    className={`ml-10 md:ml-0 w-[calc(100%-2.5rem)] md:w-1/2 ${
                      index % 2 === 0 ? "md:pl-12" : "md:pr-12"
                    }`}
                  >
                    <figure className="bg-card rounded-xl overflow-hidden shadow-soft border border-border/60">
                      <div className="aspect-[16/10] overflow-hidden">
                        <ResponsiveImage
                          mediaKey={event.mediaKey}
                          sizes="(max-width: 768px) 100vw, 45vw"
                          className="w-full h-full"
                        />
                      </div>
                      <figcaption className="px-4 py-2.5 font-display italic text-xs text-muted-foreground">
                        {event.caption}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* People Behind Satya Shikha */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="rounded-xl overflow-hidden shadow-card aspect-[4/3]">
                <ResponsiveImage
                  mediaKey="peopleBehind"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block text-accent font-medium mb-2">Community Stewards</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The People Behind Satya Shikha
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
                <p>
                  Satya Shikha has always been sustained by local educators, volunteers, 
                  parents, and well-wishers from Dahya and neighboring communities who 
                  give their time, guidance, and care to keep learning alive.
                </p>
                <p>
                  From daily classroom teaching to organizing annual education development 
                  symposiums and community workshops, every milestone is shaped by people 
                  working together in service of the village's children.
                </p>
              </div>
              <Button variant="outline" size="lg" asChild>
                <Link to="/gallery?category=Press" className="inline-flex items-center gap-2">
                  <Newspaper className="w-4 h-4" />
                  View Press & Media Coverage
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="section-padding bg-secondary/35">
        <div className="container-ngo">
          {/* Vision */}
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <span className="inline-block text-accent font-medium mb-2">Our Vision</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Every Child, Every Dream
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our vision is simple yet profound: every child in Dahya and the surrounding 
              villages should have access to joyful, value-based, holistic education. 
              We believe that education is not just about textbooks and exams — it's about 
              nurturing curious minds, compassionate hearts, and creative spirits.
            </p>
          </div>

          {/* Values — open editorial grid with hairline dividers */}
          <div className="pt-12 border-t border-border/80">
            <h3 className="font-display text-2xl font-semibold text-foreground text-center mb-10">
              Our Core Values
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
              {values.map((value) => (
                <div key={value.title} className="pt-5 border-t border-primary/25">
                  <div className="flex items-center gap-3 mb-3">
                    <value.icon className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <h4 className="font-display text-lg font-semibold text-foreground">
                      {value.title}
                    </h4>
                  </div>
                  <p className="text-muted-foreground text-sm sm:text-[15px] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-ngo text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Join Our Journey
          </h2>
          <p className="text-lg text-primary-foreground/85 max-w-2xl mx-auto mb-8">
            Whether you want to volunteer, visit, or simply learn more about our work, 
            we'd love to hear from you. Together, we can continue nurturing the 
            dreams of Dahya's children.
          </p>
          <Button variant="accent" size="xl" asChild>
            <Link to="/contact" className="inline-flex items-center gap-2">
              Get in Touch <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
