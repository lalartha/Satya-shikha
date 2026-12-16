import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Lightbulb, Users, Leaf, Palette, BookOpen, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-children-learning.jpg";
import communityImage from "@/assets/community-gathering.jpg";

const timelineEvents = [
  {
    year: "2001",
    title: "The Beginning",
    description: "Satya Shikha Children's Education Centre was launched by a group of passionate local educators and volunteers in Dahya village. Around 56 children joined in the first days, gathering under trees and in community spaces to learn.",
  },
  {
    year: "2001-2003",
    title: "Taking Root",
    description: "The initiative grew organically as more families recognized the value of joyful, community-based learning. Local volunteers dedicated their time to teaching reading, writing, and values to children of all ages.",
  },
  {
    year: "2003-2012",
    title: "Growing Together",
    description: "Satya Shikha evolved into a broader community learning space. Hundreds of children passed through our doors, learning not just academics but life skills, creativity, and the importance of community service.",
  },
  {
    year: "2012-Present",
    title: "A Living Classroom",
    description: "The initiative has matured into a comprehensive learning center with structured programs, cultural activities, and community awareness initiatives. We continue to experiment with open, value-based education approaches.",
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
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <img
            {...{ fetchpriority: "high" }}
            src={heroImage}
            alt="Children learning at Satya Shikha"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/95 via-hero-overlay/80 to-hero-overlay/60" />
        </div>
        
        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 bg-accent/90 text-accent-foreground rounded-full text-sm font-medium mb-6">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              The Journey of Satya Shikha
            </h1>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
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
              <img
                loading="lazy" decoding="async"
                src={communityImage}
                alt="Community gathering at Satya Shikha"
                className="w-full rounded-3xl shadow-hover"
              />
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
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 mt-2 ring-4 ring-background" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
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

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          {/* Vision */}
          <div className="text-center max-w-3xl mx-auto mb-16">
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

          {/* Values */}
          <div>
            <h3 className="font-display text-2xl font-semibold text-foreground text-center mb-8">
              Our Core Values
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value) => (
                <div key={value.title} className="card-ngo text-center">
                  <div className="w-14 h-14 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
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
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Whether you want to volunteer, visit, or simply learn more about our work, 
            we'd love to hear from you. Together, we can continue nurturing the 
            dreams of Dahya's children.
          </p>
          <Button variant="accent" size="xl" asChild>
            <Link to="/contact" className="flex items-center gap-2">
              Get in Touch <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
