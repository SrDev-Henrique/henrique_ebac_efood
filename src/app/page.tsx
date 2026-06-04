import { EditorialExperience } from "@/components/EditorialExperience";
import { FeaturedRestaurants } from "@/components/FeaturedRestaurants";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedRestaurants />
      <EditorialExperience />
    </main>
  );
}
