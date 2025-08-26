import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServiceCategories from "@/components/ServiceCategories";
import LocationSelector from "@/components/LocationSelector";
import FeaturedProviders from "@/components/FeaturedProviders";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServiceCategories />
        <LocationSelector />
        <FeaturedProviders />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
