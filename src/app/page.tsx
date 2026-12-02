import Hero from "@/components/sections/Hero";
import FeaturedCollections from "@/components/sections/FeaturedCollections";
import BestSellers from "@/components/sections/BestSellers";
import BrandStory from "@/components/sections/BrandStory";
import EditorialCampaign from "@/components/sections/EditorialCampaign";
import CategoryShowcase from "@/components/sections/CategoryShowcase";
import Reviews from "@/components/sections/Reviews";
import Newsletter from "@/components/sections/Newsletter";
import FinalCTA from "@/components/sections/FinalCTA";
import { DemoNotice } from "@/components/ui/Bits";
import { container } from "@/components/ui/styles";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className={`${container} pb-4`}>
        <DemoNotice><strong>NEXORA portfolio demo.</strong> LUNE ATELIER is a fictional brand. Products, prices, stock and reviews are illustrative, and no payments are processed.</DemoNotice>
      </div>
      <FeaturedCollections />
      <BestSellers />
      <BrandStory />
      <EditorialCampaign />
      <CategoryShowcase />
      <Reviews />
      <Newsletter />
      <FinalCTA />
    </>
  );
}
