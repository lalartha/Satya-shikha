import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import heroImage from "@/assets/hero-children-learning.jpg";
import childrenActivities from "@/assets/children-activities.jpg";
import communityGathering from "@/assets/community-gathering.jpg";
import culturalEvent from "@/assets/cultural-event.jpg";
import schoolBuilding from "@/assets/school-building.jpg";
import childrenPortrait from "@/assets/children-portrait.jpg";

const categories = ["All", "School", "Community", "Events", "Old Memories"];

const galleryItems = [
  { src: heroImage, alt: "Children learning under a tree", category: "School" },
  { src: childrenActivities, alt: "Art and craft activities", category: "School" },
  { src: communityGathering, alt: "Community gathering", category: "Community" },
  { src: culturalEvent, alt: "Cultural festival performance", category: "Events" },
  { src: schoolBuilding, alt: "School building view", category: "School" },
  { src: childrenPortrait, alt: "Happy children", category: "School" },
  { src: culturalEvent, alt: "Traditional dance", category: "Events" },
  { src: communityGathering, alt: "Village meeting", category: "Community" },
  { src: childrenActivities, alt: "Creative learning", category: "School" },
  { src: heroImage, alt: "Outdoor classroom", category: "Old Memories" },
  { src: schoolBuilding, alt: "Early days of school", category: "Old Memories" },
  { src: childrenPortrait, alt: "Smiling faces", category: "Events" },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-primary">
        <div className="container-ngo relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-accent/90 text-accent-foreground rounded-full text-sm font-medium mb-6">
            Photo Gallery
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Moments of Joy
          </h1>
          <p className="text-lg text-primary-foreground/90 leading-relaxed max-w-2xl mx-auto">
            A collection of cherished moments from our journey — children learning, 
            communities gathering, and cultures celebrating together.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-background border-b border-border sticky top-16 md:top-20 z-40">
        <div className="container-ngo">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="lg"
                onClick={() => setActiveCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-background">
        <div className="container-ngo">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                  index % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  loading="lazy" decoding="async"
                  src={item.src}
                  alt={item.alt}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                    index % 5 === 0 ? "h-64 md:h-full min-h-[300px]" : "h-48 md:h-56"
                  }`}
                />
                <div className="absolute inset-0 bg-hero-overlay/0 group-hover:bg-hero-overlay/40 transition-colors flex items-end">
                  <div className="p-4 w-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-primary-foreground text-sm font-medium">{item.alt}</p>
                    <p className="text-primary-foreground/70 text-xs">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No photos in this category yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-hero-overlay/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </Button>
          <img
            loading="lazy" decoding="async"
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[85vh] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary-foreground text-lg font-medium">
            {selectedImage.alt}
          </p>
        </div>
      )}

      {/* Upload CTA */}
      <section className="section-padding bg-muted">
        <div className="container-ngo text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Have Photos to Share?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            If you have photos from past events or memories of Satya Shikha, 
            we'd love to add them to our collection. Contact us to share your memories.
          </p>
          <Button variant="default" size="lg" asChild>
            <a href="/contact">Contact Us</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
