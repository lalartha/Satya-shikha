import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Calendar,
  Clock,
  Users,
  Heart,
  Palette,
  Music,
  TreePine,
  Award,
  ArrowRight,
  Phone,
  FileText,
  MessageCircle,
} from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { ImageLightbox, type LightboxItem } from "@/components/ImageLightbox";
import { MEDIA, type MediaKey } from "@/data/media";

const subjects = [
  "Odia Language & Literature",
  "Hindi Language",
  "English Basics",
  "Mathematics",
  "Environmental Science",
  "Social Studies",
  "Arts & Crafts",
  "Music & Dance",
  "Life Skills",
  "Moral Education",
];

const activities = [
  {
    icon: Music,
    title: "Cultural Events & Festivals",
    description:
      "Regular celebrations of local festivals, national days, and cultural programs where children showcase their talents.",
  },
  {
    icon: Award,
    title: "Sports and Games",
    description:
      "Daily outdoor play, traditional games like kabaddi and kho-kho, and annual sports day celebrations.",
  },
  {
    icon: Palette,
    title: "Arts, Craft & Music",
    description:
      "Creative expression through drawing, painting, handicrafts, and learning traditional songs and instruments.",
  },
  {
    icon: TreePine,
    title: "Nature-Based Learning",
    description:
      "Nature walks, gardening, and environmental activities that connect children with the land.",
  },
];

const values = [
  "Cooperation and teamwork",
  "Respect for elders and peers",
  "Responsibility for self and community",
  "Care for nature and animals",
  "Honesty and truthfulness",
  "Kindness and empathy",
];

const schoolGalleryKeys: MediaKey[] = [
  "schoolGroup",
  "classroomLearning",
  "healthAwareness",
  "kidsTiffin",
  "kidsCourtyard",
  "schoolBuilding",
];

const School = () => {
  const [showAdmissionGuide, setShowAdmissionGuide] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = schoolGalleryKeys.map((key) => ({
    src: MEDIA[key].fullSrc,
    alt: MEDIA[key].alt,
    caption: MEDIA[key].caption,
  }));

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResponsiveImage
            mediaKey="schoolBuilding"
            sizes="100vw"
            priority
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero-overlay/95 via-hero-overlay/80 to-hero-overlay/55" />
        </div>

        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 bg-accent/95 text-accent-foreground rounded-full text-sm font-medium mb-6">
              Satya Shikha School
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              A Living Classroom in Dahya
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/90 leading-relaxed mb-8">
              Where joyful learning meets holistic development. Our community-based 
              school offers quality education rooted in values, creativity, and 
              care for every child.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Button variant="accent" size="xl" className="w-full sm:w-auto" asChild>
                <a href="#admissions" className="flex items-center justify-center gap-2">
                  Admissions Information
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto" asChild>
                <Link to="/contact" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="section-padding bg-accent/10" style={{ scrollMarginTop: "100px" }}>
        <div className="container-ngo">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-semibold mb-4">
                Now Enrolling
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Admissions Open
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We welcome children from Dahya and surrounding villages who are eager to learn 
                in a supportive, nurturing environment. Our school offers affordable, quality 
                education with a focus on holistic development.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="card-ngo">
                  <Users className="w-8 h-8 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground">Age Group</h4>
                  <p className="text-muted-foreground text-sm">5 to 14 years</p>
                </div>
                <div className="card-ngo">
                  <Clock className="w-8 h-8 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground">School Timings</h4>
                  <p className="text-muted-foreground text-sm">9:00 AM - 3:00 PM</p>
                </div>
                <div className="card-ngo">
                  <BookOpen className="w-8 h-8 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground">Classes</h4>
                  <p className="text-muted-foreground text-sm">Pre-primary to Class 8</p>
                </div>
                <div className="card-ngo">
                  <Calendar className="w-8 h-8 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground">Session</h4>
                  <p className="text-muted-foreground text-sm">April to March</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Button
                  type="button"
                  variant="default"
                  size="lg"
                  onClick={() => setShowAdmissionGuide((prev) => !prev)}
                  aria-expanded={showAdmissionGuide}
                  className="flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  {showAdmissionGuide ? "Hide Admission Steps" : "How to Apply"}
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact" className="flex items-center justify-center">
                    Enquire Now
                  </Link>
                </Button>
              </div>

              {showAdmissionGuide && (
                <div className="mt-6 p-5 rounded-2xl bg-card border border-border shadow-soft space-y-3 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">
                    Admission Enquiry Details
                  </p>
                  <p>
                    Admission forms are provided directly at the school in Dahya village 
                    (Monday to Saturday, 9:00 AM – 5:00 PM). Please share the student's 
                    name, age, preferred class, and parent/guardian phone number when reaching out:
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="tel:+918658675196"
                      className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline"
                    >
                      <Phone className="w-4 h-4" /> Call +91 8658675196
                    </a>
                    <a
                      href="https://wa.me/918658675196?text=Hello!%20I%20would%20like%20to%20enquire%20about%20school%20admissions%20at%20Satya%20Shikha."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" /> Message on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="relative flex justify-center">
              <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-hover aspect-[3/4]">
                <ResponsiveImage
                  mediaKey="kidsCourtyard"
                  sizes="(max-width: 1024px) 90vw, 448px"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academics Section */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-accent font-medium mb-2">Academics</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Teach
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our curriculum blends academic foundations with life skills and cultural learning. 
              Small class sizes ensure every child receives personalized attention.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {subjects.map((subject) => (
              <div
                key={subject}
                className="card-ngo text-center py-5 px-4 flex items-center justify-center"
              >
                <p className="font-medium text-foreground text-sm sm:text-base">{subject}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 bg-secondary rounded-3xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Child-Centered Teaching
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    Small class sizes (15-20 students) for individual attention
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    Learning through activities, stories, and games
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    Regular parent-teacher interactions
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    No harsh punishments — positive discipline only
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    Focus on understanding, not rote memorization
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-soft aspect-[16/9]">
                <ResponsiveImage
                  mediaKey="classroomLearning"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="section-padding bg-muted">
        <div className="container-ngo">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-accent font-medium mb-2">Beyond the Classroom</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Activities & Life at School
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Education at Satya Shikha goes far beyond textbooks. Our children 
              participate in a rich variety of activities that nurture creativity, 
              physical health, and cultural awareness.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {activities.map((activity) => (
              <div key={activity.title} className="card-ngo flex gap-4">
                <div className="w-14 h-14 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                  <activity.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {activity.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethics & Values */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-accent font-medium mb-2">
                <Heart className="w-5 h-5" />
                Character Building
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ethics & Values
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Satya Shikha, we believe that good education must include character 
                development. We integrate ethical learning into daily school life, 
                helping children grow into responsible, caring individuals.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {values.map((value) => (
                  <div key={value} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                    <span className="text-muted-foreground text-sm">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-hover aspect-[16/9]">
              <ResponsiveImage
                mediaKey="morningPrayer"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* School Gallery */}
      <section className="section-padding bg-muted">
        <div className="container-ngo">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-accent font-medium mb-2">School Gallery</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Life at Satya Shikha School
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              A glimpse into daily learning, shared meals, health awareness, and courtyard life at our school.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {schoolGalleryKeys.map((key, index) => (
              <button
                key={key}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photo: ${MEDIA[key].caption}`}
                className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/3] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 shadow-soft"
              >
                <ResponsiveImage
                  mediaKey={key}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-primary-foreground text-sm font-medium">
                    {MEDIA[key].caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link to="/gallery" className="inline-flex items-center gap-2">
                View Full Gallery <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-ngo text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Give Your Child the Gift of Learning
          </h2>
          <p className="text-lg text-primary-foreground/85 max-w-2xl mx-auto mb-8">
            Join the Satya Shikha family. Contact us to visit the school, 
            learn about admissions, or simply to know more about our approach to education.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact" className="flex items-center justify-center gap-2">
                Contact for Admission <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="tel:+918658675196" className="flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call: +91 8658675196
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default School;
