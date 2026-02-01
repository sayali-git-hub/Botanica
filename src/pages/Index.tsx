import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { IngredientScience } from "@/components/IngredientScience";
import { SkinRoutine } from "@/components/SkinRoutine";
import { ExpertBacking } from "@/components/ExpertBacking";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <IngredientScience />
      <SkinRoutine />
      <Testimonials />
      <ExpertBacking />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;