import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Users, Music, Heart, ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/children-activities.jpg";
import childrenActivities from "@/assets/children-activities.jpg";
import communityGathering from "@/assets/community-gathering.jpg";
import culturalEvent from "@/assets/cultural-event.jpg";
import childrenPortrait from "@/assets/children-portrait.jpg";

const programs = [
  {
    id: "learning",
    icon: BookOpen,
    title: "Children's Learning Spaces",
    subtitle: "Joyful Education for All",
    description: "At the heart of Satya Shikha is our commitment to making learning a joyful experience. We believe children learn best when they are engaged, curious, and having fun.",
    features: [
      "Daily reading and storytelling sessions in Odia and Hindi",
      "Mathematics through games, puzzles, and real-life applications",
      "Science exploration through nature walks and simple experiments",
      "Creative writing and poetry workshops",
      "Small group activities for personalized attention",
      "Homework help and exam preparation support",
    ],
    image: childrenActivities,
  },
  {
    id: "community",
    icon: Users,
    title: "Community Education & Awareness",
    subtitle: "Learning Together, Growing Together",
    description: "Education at Satya Shikha extends beyond children to the entire community. We organize regular awareness sessions on topics that matter to village life.",
    features: [
      "Health and hygiene awareness campaigns",
      "Environmental conservation and cleanliness drives",
      "Women's empowerment and self-help group support",
      "Financial literacy and savings awareness",
      "Social harmony and conflict resolution workshops",
      "Parenting and child development discussions",
    ],
    image: communityGathering,
  },
  {
    id: "culture",
    icon: Music,
    title: "Culture, Sports & Festivals",
    subtitle: "Celebrating Our Heritage",
    description: "We believe that cultural activities are essential for holistic development. Through music, dance, drama, and sports, children discover their talents and build confidence.",
    features: [
      "Traditional Odissi and folk dance training",
      "Local songs and music appreciation",
      "Drama and theater performances",
      "Sports activities including kabaddi, kho-kho, and cricket",
      "Art and craft workshops using local materials",
      "Festival celebrations: Nuakhai, Dussehra, Independence Day",
    ],
    image: culturalEvent,
  },
  {
    id: "ethics",
    icon: Heart,
    title: "Ethics and Values",
    subtitle: "Building Character, Nurturing Hearts",
    description: "Academic knowledge alone is not enough. We work intentionally to instill values that will guide children throughout their lives.",
    features: [
      "Daily prayers and reflection time",
      "Stories from Indian epics and moral tales",
      "Empathy and kindness exercises",
      "Cooperation and teamwork activities",
      "Respect for elders and care for younger children",
      "Environmental responsibility and love for nature",
    ],
    image: childrenPortrait,
  },
];

const OurWork = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <img
            {...{ fetchpriority: "high" }}
            src={heroImage}
            alt="Children engaged in activities"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/95 via-hero-overlay/80 to-hero-overlay/60" />
        </div>
        
        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 bg-accent/90 text-accent-foreground rounded-full text-sm font-medium mb-6">
              Our Programs
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              What We Do
            </h1>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              From classroom learning to community gatherings, from cultural celebrations 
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
          <div className="space-y-24">
            {programs.map((program, index) => (
              <div
                key={program.id}
                id={program.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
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
                  <img
                    loading="lazy" decoding="async"
                    src={program.image}
                    alt={program.title}
                    className="w-full rounded-3xl shadow-hover"
                  />
                </div>
              </div>
            ))}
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
              <Link to="/contact" className="flex items-center gap-2">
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
