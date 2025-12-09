import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { FocusAreas } from "@/components/home/FocusAreas";
import { FeaturedStories } from "@/components/home/FeaturedStories";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <WhoWeAre />
      <FocusAreas />
      <FeaturedStories />
      <CTASection />
    </Layout>
  );
};

export default Index;
