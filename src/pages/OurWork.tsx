import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Users, Music, Heart, ArrowRight, Sparkles, Newspaper } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import type { MediaKey } from "@/data/media";

const programs: {
  id: string;
  icon: typeof BookOpen;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  mediaKey: MediaKey;
}[] = [
  {
    id: "learning",
    icon: BookOpen,
    title: "Children's Learning Spaces",
    subtitle: "Joyful Education for All",
    description:
      "At the heart of Satya Shikha is our commitment to making learning a joyful experience. We believe children learn best when they are engaged, curious, and supported.",
    features: [
      "Daily reading and storytelling sessions in Odia and Hindi",
      "Mathematics through games, puzzles, and real-life applications",
      "Science exploration through nature walks and simple experiments",
      "Creative writing and poetry workshops",
      "Small group activities for personalized attention",
      "Homework help and exam preparation support",
    ],
    mediaKey: "classroomLearning",
  },
  {
    id: "community",
    icon: Users,
    title: "Community Education & Awareness",
    subtitle: "Learning Together, Growing Together",
    description:
      "Education at Satya Shikha extends beyond children to the entire community. Through women's and girls' circles, outdoor mentoring discussions, and shared village activities, we engage families in topics that matter to village life.",
    features: [
      "Women's and girls' learning and empowerment workshops",
      "Health and hygiene awareness campaigns",
      "Environmental conservation and cleanliness drives",
      "Community mentoring and participatory planning discussions",
      "Social harmony and conflict resolution workshops",
      "Parenting and child development discussions",
    ],
    mediaKey: "nariShaktiWorkshop",
  },
  {
    id: "culture",
    icon: Music,
    title: "Culture, Sports & Community Gatherings",
    subtitle: "Celebrating Our Heritage",
    description:
      "Cultural gatherings and outdoor community outings are essential for holistic growth. Through shared programmes, music, drama, and outdoor exploration, children and youth build confidence and community bonds.",
    features: [
      "Traditional Odissi and folk dance training",
      "Local songs and music appreciation",
      "Drama and theater performances",
      "Sports activities including kabaddi, kho-kho, and cricket",
      "Art and craft workshops using local materials",
      "Festival celebrations: Nuakhai, Dussehra, Independence Day",
    ],
    mediaKey: "stageGuests",
  },
  {
    id: "ethics",
    icon: Heart,
    title: "Ethics and Values",
    subtitle: "Building Character, Nurturing Hearts",
    description:
      "Academic knowledge alone is not enough. We work intentionally to instill values that will guide children throughout their lives.",
    features: [
      "Daily prayers and reflection time",
      "Stories from Indian epics and moral tales",
      "Empathy and kindness exercises",
      "Cooperation and teamwork activities",
      "Respect for elders and care for younger children",
      "Environmental responsibility and love for nature",
    ],
    mediaKey: "morningPrayer",
  },
];

const OurWork = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResponsiveImage
            mediaKey="outdoorDiscussion"
            sizes="100vw"
            priority
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/95 via-hero-overlay/85 to-hero-overlay/60" />
        </div>

        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 bg-accent/95 text-accent-foreground rounded-full text-sm font-medium mb-6">
              Our Programs
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              What We Do
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/90 leading-relaxed">
              From classroom learning to community gatherings, from cultural programmes 
              to value-based education — discover the many ways we nurture minds and 
              hearts in Dahya village.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {programs.map((program) => (
              <a
                key={program.id}
                href={`#${program.id}`}
                className="card-ngo text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <program.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {program.subtitle}
                </p>
              </a>
            ))}
          </div>

          {/* Detailed Sections */}
          <div className="space-y-20 md:space-y-24">
            {programs.map((program, index) => (
              <div
                key={program.id}
                id={program.id}
                className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center"
                style={{ scrollMarginTop: "100px" }}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center gap-2 text-accent font-medium mb-2">
                    <program.icon className="w-5 h-5" />
                    {program.subtitle}
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {program.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {program.description}
                  </p>
                  <ul className="space-y-3">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="rounded-3xl overflow-hidden shadow-hover aspect-[16/10] sm:aspect-[4/3]">
                    <ResponsiveImage
                      mediaKey={program.mediaKey}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Community Mentoring & Outdoor Life */}
          <div className="mt-20 md:mt-24 pt-16 border-t border-border">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-block text-accent font-medium mb-2">In the Field</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
                Community Mentoring & Outdoor Learning
              </h2>
              <p className="text-muted-foreground">
                Learning and dialogue happen in open courtyards, beneath village trees, 
                and during shared outdoor activities.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-8">
              <figure className="card-ngo p-0 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    mediaKey="outdoorDiscussion"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    Open-Air Community Discussions
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Educators and youth volunteers meeting outdoors under tree shade to plan activities and mentor students.
                  </p>
                </figcaption>
              </figure>
              <figure className="card-ngo p-0 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    mediaKey="communityStream"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    Outdoor Nature & Village Outings
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Shared outings along local streams that bring volunteers and children together outside the classroom.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Education Development Symposiums */}
          <div id="symposium" className="mt-20 md:mt-24 pt-16 border-t border-border" style={{ scrollMarginTop: "100px" }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="inline-block text-accent font-medium mb-2">Annual Dialogue</span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
                  Shiksha Bikash Alochanachakra (Education Development Symposiums)
                </h2>
                <p className="text-muted-foreground">
                  Satya Shikha regularly convenes students, educators, and community members in Dahya 
                  to discuss primary education, research, youth employment, and child-centered learning.
                </p>
              </div>
              <Button variant="outline" size="lg" asChild className="flex-shrink-0">
                <Link to="/gallery?category=Press" className="inline-flex items-center gap-2">
                  <Newspaper className="w-4 h-4" />
                  Read Press Reports
                </Link>
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <figure className="card-ngo p-0 overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    mediaKey="symposium25"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="p-6">
                  <span className="text-xs font-medium text-accent uppercase tracking-wide">
                    December 2025
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground mt-1 mb-2">
                    25th Shiksha Bikash Alochanachakra
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Educators and community guests discussing primary education and future initiatives across surrounding villages.
                  </p>
                </figcaption>
              </figure>

              <figure className="card-ngo p-0 overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    mediaKey="symposium26"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="p-6">
                  <span className="text-xs font-medium text-accent uppercase tracking-wide">
                    November 2026
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground mt-1 mb-2">
                    26th Shiksha Bikash Alochanachakra
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Two-day symposium at Jeevan Bikash Higher Secondary School, Dahya featuring student papers and educational dialogue.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="section-padding bg-muted">
        <div className="container-ngo">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-accent font-medium mb-2">Support Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Help Us Do More
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              All our programs depend on the goodwill of volunteers and supporters. 
              Whether you can offer your time, skills, or resources, there's a place 
              for you in the Satya Shikha family. Reach out to learn how you can contribute.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact" className="inline-flex items-center gap-2">
                Write to Us to Support <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurWork;
