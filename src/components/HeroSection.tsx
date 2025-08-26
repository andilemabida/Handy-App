import { Button } from "@/components/ui/button";
import { MapPin, Users, Star, Shield } from "lucide-react";
import heroImage from "@/assets/hero-providers.jpg";
import { Link } from "react-router-dom";


const HeroSection = () => {
  return (
    <section className="hero-gradient min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto animate-fade-in">
        {/*<div className="mb-8 animate-bounce-gentle">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Users className="w-10 h-10 text-white" />
          </div>
        </div>*/}

        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Find Trusted Local
          <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
            Service Providers
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Connect with verified cleaners, handymen, and gardeners across all 9 provinces of South Africa
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link to="/providers">
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 shadow-hero px-8 py-6 text-lg font-semibold"
          >
            Find Service Providers
          </Button>
          </Link>
          <Button 
            variant="outline" 
            size="lg"
            className="border-white/30 text-black hover:bg-white/10 backdrop-blur-sm px-8 py-6 text-lg font-semibold"
          >
            Become a Provider
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto text-white/80">
          <div className="text-center">
            <MapPin className="w-8 h-8 mx-auto mb-2" />
            <p className="font-semibold">9 Provinces</p>
            <p className="text-sm">Full Coverage</p>
          </div>
          <div className="text-center">
            <Shield className="w-8 h-8 mx-auto mb-2" />
            <p className="font-semibold">Verified</p>
            <p className="text-sm">Providers</p>
          </div>
          <div className="text-center">
            <Star className="w-8 h-8 mx-auto mb-2" />
            <p className="font-semibold">Rated</p>
            <p className="text-sm">Reviews</p>
          </div>
          <div className="text-center">
            <Users className="w-8 h-8 mx-auto mb-2" />
            <p className="font-semibold">Trusted</p>
            <p className="text-sm">Community</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;