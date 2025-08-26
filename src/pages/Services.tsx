import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Star, Search, Brush } from "lucide-react"; 
import { supabase } from "@/lib/supabase";

const Services = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        // Get all service categories
        const { data: categoriesData, error: categoriesError } = await supabase
          .from("service_categories")
          .select("*");
        if (categoriesError) throw categoriesError;

        const servicesWithStats = await Promise.all(
          categoriesData.map(async (category) => {
            // Get all provider_services for this category
            const { data: providerServices } = await supabase
              .from("provider_services")
              .select("provider_id")
              .eq("category_id", category.id);

            const providerIds = providerServices?.map(p => p.provider_id) || [];

            // Count providers
            const providerCount = providerIds.length;

            // Calculate average rating
            let avgRating = 0;
            if (providerIds.length > 0) {
              const { data: reviewsData } = await supabase
                .from("reviews")
                .select("rating")
                .in("provider_id", providerIds);

              const ratings = reviewsData?.map(r => r.rating) || [];
              avgRating = ratings.length
                ? ratings.reduce((a, b) => a + b, 0) / ratings.length
                : 0;
            }

            // Optional: fetch dynamic price from providers table
            let avgPrice = "R100-R500";
            if (providerIds.length > 0) {
              const { data: providersData } = await supabase
                .from("service_providers")
                .select("hourly_rate")
                .in("id", providerIds);

              const rates = providersData?.map(p => p.hourly_rate).filter(Boolean) || [];
              if (rates.length) {
                const minRate = Math.min(...rates);
                const maxRate = Math.max(...rates);
                avgPrice = `R${minRate}-${maxRate}`;
              }
            }

            return {
              id: category.id,
              name: category.name,
              description: category.description,
              providers: providerCount,
              avgRating: parseFloat(avgRating.toFixed(1)),
              avgPrice,
              categories: ["Example Subcategory"], // replace if you have real subcategories
              icon: Brush // fallback icon
            };
          })
        );

        setServices(servicesWithStats);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching services:", error);
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/20 py-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Browse All Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Find trusted professionals for all your home and business needs across South Africa
            </p>
            
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search for services..."
                className="pl-10 pr-4 py-3 text-lg"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <p className="text-center text-muted-foreground">Loading services...</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map(service => {
                  const IconComponent = service.icon || Brush;
                  return (
                    <Card key={service.id} className="hover:shadow-elevated transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <IconComponent className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-foreground mb-2">{service.name}</h3>
                            <p className="text-muted-foreground mb-3">{service.description}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                          <div className="text-center">
                            <div className="font-semibold text-foreground">{service.providers}</div>
                            <div className="text-muted-foreground">Providers</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold text-foreground">{service.avgRating}</span>
                            </div>
                            <div className="text-muted-foreground">Avg Rating</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold text-foreground">{service.avgPrice}</div>
                            <div className="text-muted-foreground">Price Range</div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {service.categories.map((category: string) => (
                              <Badge key={category} variant="secondary" className="text-xs">{category}</Badge>
                            ))}
                          </div>
                        </div>

                        <Button className="w-full">Find {service.name} Providers</Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
