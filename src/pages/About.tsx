import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, MapPin, Star, Clock, CheckCircle, Smartphone, CreditCard, HeadphonesIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

const About = () => {
  const [stats, setStats] = useState({ providers: 0, provinces: 0, avgRating: 0 });
  const [loading, setLoading] = useState(true);

  // Dynamic stats from Supabase
useEffect(() => {
  const fetchStats = async () => {
    try {
      // Total providers
      const { data: providersData, count: providerCount, error: providersError } = await supabase
        .from("service_providers")
        .select("*", { count: "exact" });
      if (providersError) throw providersError;

      // Unique provinces
      const { data: provincesData, error: provincesError } = await supabase
        .from("profiles")
        .select("province");
      if (provincesError) throw provincesError;

      const provincesSet = new Set(provincesData?.map(p => p.province).filter(Boolean));

      // Average rating
      const { data: ratingsData, error: ratingsError } = await supabase
        .from("reviews")
        .select("rating");
      if (ratingsError) throw ratingsError;

      const ratings = ratingsData?.map(r => r.rating) || [];
      const avgRating = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;

      setStats({
        providers: providerCount || 0,
        provinces: provincesSet.size,
        avgRating,
      });

      setLoading(false);
    } catch (error) {
      console.error("Error fetching stats:", error);
      setLoading(false);
    }
  };

  fetchStats();
}, []);


  const steps = [
    { step: 1, title: "Browse & Search", description: "Find the service you need and browse verified providers in your area", icon: Smartphone },
    { step: 2, title: "Compare & Choose", description: "Compare profiles, ratings, and prices to find the perfect match", icon: Star },
    { step: 3, title: "Book & Pay", description: "Book your service and pay securely through our platform", icon: CreditCard },
    { step: 4, title: "Get Support", description: "Enjoy your service with 24/7 customer support and satisfaction guarantee", icon: HeadphonesIcon },
  ];

  const features = [
    { icon: Shield, title: "Verified Providers", description: "All providers are background-checked and verified for your safety" },
    { icon: Star, title: "Rated & Reviewed", description: "Read honest reviews from real customers to make informed decisions" },
    { icon: MapPin, title: "Nationwide Coverage", description: "Services available across all 9 provinces of South Africa" },
    { icon: Clock, title: "Quick Response", description: "Most providers respond within 30 minutes to 2 hours" },
    { icon: CreditCard, title: "Secure Payments", description: "Safe and secure payment processing with multiple payment options" },
    { icon: HeadphonesIcon, title: "24/7 Support", description: "Round-the-clock customer support for any questions or issues" },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/20 py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">How Handy Works</h1>
            <p className="text-xl text-muted-foreground mb-8">Connecting South Africans with trusted local service providers has never been easier</p>

            {!loading && (
              <div className="flex items-center justify-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>{stats.providers.toLocaleString()} Providers</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{stats.provinces} Provinces</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  <span>{stats.avgRating} Avg Rating</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Simple Steps to Get Help</h2>
              <p className="text-xl text-muted-foreground">Getting the help you need is just a few clicks away</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step) => {
                const IconComponent = step.icon;
                return (
                  <Card key={step.step} className="text-center relative">
                    <CardContent className="p-6">
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                          {step.step}
                        </Badge>
                      </div>
                      <div className="mt-4 mb-6">
                        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                          <IconComponent className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-secondary/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Handy?</h2>
              <p className="text-xl text-muted-foreground">We're committed to providing the best service experience in South Africa</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={feature.title} className="hover:shadow-elevated transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                          <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Safety & CTA sections remain the same */}
      </main>

      <Footer />
    </div>
  );
};

export default About;
