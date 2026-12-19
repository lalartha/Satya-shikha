import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Newspaper, ZoomIn } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { ImageLightbox, type LightboxItem } from "@/components/ImageLightbox";
import { MEDIA, PRESS_CUTTINGS, type MediaKey, type PressCutting } from "@/data/media";

const categories = ["All", "School", "Community", "Events", "Press", "Old Memories"] as const;
type Category = (typeof categories)[number];

const photoGalleryKeys: MediaKey[] = [
  "schoolBuilding",
  "communityGathering",
  "classroomLearning",
  "nariShaktiWorkshop",
  "symposium26",
  "kidsTiffin",
  "peopleBehind",
  "stageGuests",
  "healthAwareness",
  "outdoorDiscussion",
  "kidsCourtyard",
  "communityStream",
  "schoolGroup",
  "morningPrayer",
  "symposium25",
  "j2",
  "j5",
  "j4",
  "j1",
  "j6",
  "j3",
];

const Gallery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = useMemo<Category>(() => {
    const param = searchParams.get("category");
    return categories.includes(param as Category) ? (param as Category) : "All";
  }, [searchParams]);

  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    if (category === "All") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredPhotoKeys = useMemo(() => {
    if (activeCategory === "Press") return [];
    if (activeCategory === "All") return photoGalleryKeys;
    return photoGalleryKeys.filter((key) => MEDIA[key].category === activeCategory);
  }, [activeCategory]);

  const photoLightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredPhotoKeys.map((key) => ({
        src: MEDIA[key].fullSrc,
        alt: MEDIA[key].alt,
        caption: MEDIA[key].caption,
        meta: MEDIA[key].category,
      })),
    [filteredPhotoKeys]
  );

  const pressLightboxItems: LightboxItem[] = useMemo(
    () =>
      PRESS_CUTTINGS.map((cutting) => ({
        src: MEDIA[cutting.mediaKey].fullSrc,
        alt: MEDIA[cutting.mediaKey].alt,
        caption: `${cutting.headline} — ${cutting.headlineEnglish}`,
        meta: `${cutting.newspaper}${cutting.edition ? ` • ${cutting.edition}` : ""} • ${cutting.publishedDate}`,
      })),
    []
  );

  const prominentPress = PRESS_CUTTINGS.filter((item) => item.prominent);
  const supplementaryPress = PRESS_CUTTINGS.filter((item) => !item.prominent);

  const openPhotoAt = (index: number) => {
    setLightboxState({ items: photoLightboxItems, index });
  };

  const openPressCutting = (cutting: PressCutting) => {
    const idx = PRESS_CUTTINGS.findIndex((item) => item.id === cutting.id);
    setLightboxState({ items: pressLightboxItems, index: idx >= 0 ? idx : 0 });
  };

  const showPressSection = activeCategory === "All" || activeCategory === "Press";

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 md:py-28 bg-gradient-to-br from-primary via-primary to-[hsl(155_45%_16%)] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_85%_25%,hsl(var(--accent))_0%,transparent_48%)]"
        />
        <div className="container-ngo relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-accent mb-4">
              Photo &amp; Press Archive
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-[1.14] mb-5">
              Moments of Joy &amp; Recognition
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/90 leading-relaxed">
              Authentic photographs from our classrooms, village gatherings, archival memories, 
              and regional newspaper coverage in Odisha.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-5 sm:py-6 bg-background border-b border-border sticky top-16 md:top-20 z-40">
        <div className="container-ngo">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                type="button"
                variant={activeCategory === category ? "default" : "outline"}
                size="default"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={activeCategory === category}
                className="rounded-full min-h-[44px] px-5"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      {filteredPhotoKeys.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-ngo">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotoKeys.map((key, index) => {
                const item = MEDIA[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => openPhotoAt(index)}
                    aria-label={`Open photo: ${item.caption}`}
                    className="group relative rounded-2xl overflow-hidden bg-muted shadow-soft hover:shadow-hover transition-all duration-300 aspect-[4/3] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <ResponsiveImage
                      mediaKey={key}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-hero-overlay/85 via-hero-overlay/15 to-transparent sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity flex items-end">
                      <div className="p-4 w-full">
                        <span className="inline-block text-xs font-medium text-accent mb-1">
                          {item.category}
                        </span>
                        <p className="text-primary-foreground text-sm font-medium leading-snug">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Press & Media Section */}
      {showPressSection && (
        <section
          id="press"
          className={`section-padding ${filteredPhotoKeys.length > 0 ? "bg-muted" : "bg-background"}`}
          style={{ scrollMarginTop: "140px" }}
        >
          <div className="container-ngo">
            <div className="max-w-2xl mb-10">
              <span className="inline-flex items-center gap-2 text-accent font-medium mb-2">
                <Newspaper className="w-4 h-4" />
                Press & Media
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                Newspaper Coverage
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Regional Odia press reports covering Satya Shikha's annual Shiksha Bikash 
                Alochanachakra symposiums in Dahya. Select any cutting to expand and read the full text.
              </p>
            </div>

            {/* Prominent Cuttings */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {prominentPress.map((cutting) => (
                <article
                  key={cutting.id}
                  className="card-ngo p-0 overflow-hidden flex flex-col border border-border/60"
                >
                  <button
                    type="button"
                    onClick={() => openPressCutting(cutting)}
                    aria-label={`Expand ${cutting.newspaper} cutting from ${cutting.publishedDate}`}
                    className="group relative aspect-[4/3] w-full bg-card overflow-hidden border-b border-border/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ResponsiveImage
                      mediaKey={cutting.mediaKey}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      objectFit="contain"
                      className="w-full h-full p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium shadow">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Expand to Read
                    </span>
                  </button>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium">
                        {cutting.newspaper}
                      </span>
                      <span>{cutting.publishedDate}</span>
                    </div>
                    {cutting.edition && (
                      <p className="text-xs text-muted-foreground mb-2">{cutting.edition}</p>
                    )}
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {cutting.headline}
                    </h3>
                    <p className="text-xs font-medium text-primary mb-3">
                      {cutting.headlineEnglish}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {cutting.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Supplementary Clippings */}
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Additional Clippings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {supplementaryPress.map((cutting) => (
                  <article
                    key={cutting.id}
                    className="card-ngo p-5 flex flex-col sm:flex-row gap-5 items-center border border-border/60"
                  >
                    <button
                      type="button"
                      onClick={() => openPressCutting(cutting)}
                      aria-label={`Expand ${cutting.headlineEnglish}`}
                      className="group relative w-full sm:w-44 aspect-[4/3] flex-shrink-0 rounded-xl overflow-hidden bg-card border border-border/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ResponsiveImage
                        mediaKey={cutting.mediaKey}
                        sizes="(max-width: 640px) 100vw, 180px"
                        objectFit="contain"
                        className="w-full h-full p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground text-[11px] font-medium">
                        <ZoomIn className="w-3 h-3" /> Read
                      </span>
                    </button>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground mb-1">
                        {cutting.newspaper} • {cutting.publishedDate}
                      </p>
                      <h4 className="font-display text-base font-semibold text-foreground mb-1">
                        {cutting.headline}
                      </h4>
                      <p className="text-xs font-medium text-primary mb-2">
                        {cutting.headlineEnglish}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cutting.summary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      <ImageLightbox
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onIndexChange={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />

      {/* Share Photos CTA */}
      <section className={`section-padding ${showPressSection && filteredPhotoKeys.length > 0 ? "bg-background" : "bg-muted"}`}>
        <div className="container-ngo text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Have Photos to Share?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            If you have photos from past events or memories of Satya Shikha, 
            we'd love to add them to our collection. Contact us to share your memories.
          </p>
          <Button variant="default" size="lg" asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
