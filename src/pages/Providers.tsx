import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProviderCard from "@/components/ProviderCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Star, Verified, Clock, TrendingUp } from "lucide-react";

const Providers = () => {
  const [providers, setProviders] = useState<any[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Search + filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [minRating, setMinRating] = useState<number | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Fetch providers from backend
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await fetch("/api/providers?status=approved"); // ✅ adjust API path
        const data = await res.json();
        setProviders(data);
        setFilteredProviders(data);
      } catch (err) {
        console.error("Failed to fetch providers", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, []);

  // Apply filters
  useEffect(() => {
    let results = [...providers];

    if (searchTerm) {
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.service.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedService) {
      results = results.filter((p) =>
        p.service.toLowerCase().includes(selectedService.toLowerCase())
      );
    }

    if (selectedLocation) {
      results = results.filter((p) =>
        p.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    if (minRating) {
      results = results.filter((p) => p.rating >= minRating);
    }

    if (verifiedOnly) {
      results = results.filter((p) => p.isVerified);
    }

    setFilteredProviders(results);
  }, [searchTerm, selectedService, selectedLocation, minRating, verifiedOnly, providers]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/20 py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find Trusted Providers
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Browse verified service providers in your area
            </p>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search providers or services..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select onValueChange={(v) => setSelectedService(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cleaning">House Cleaning</SelectItem>
                  <SelectItem value="gardening">Gardening</SelectItem>
                  <SelectItem value="handyman">Handyman</SelectItem>
                  <SelectItem value="painting">Painting</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(v) => setSelectedLocation(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="johannesburg">Johannesburg</SelectItem>
                  <SelectItem value="cape town">Cape Town</SelectItem>
                  <SelectItem value="durban">Durban</SelectItem>
                  <SelectItem value="pretoria">Pretoria</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-80">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Filter className="w-5 h-5" />
                    <h3 className="text-lg font-semibold">Filters</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Rating Filter */}
                    <div>
                      <h4 className="font-medium mb-3">Minimum Rating</h4>
                      <div className="space-y-2">
                        {[5, 4, 3].map((rating) => (
                          <label key={rating} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="rating"
                              className="text-primary"
                              onChange={() => setMinRating(rating)}
                            />
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{rating}+ Stars</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Verification Filter */}
                    <div>
                      <h4 className="font-medium mb-3">Verification</h4>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="text-primary"
                          checked={verifiedOnly}
                          onChange={(e) => setVerifiedOnly(e.target.checked)}
                        />
                        <Verified className="w-4 h-4 text-success" />
                        <span>Verified Only</span>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Available Providers</h2>
                  <p className="text-muted-foreground">
                    {loading
                      ? "Loading providers..."
                      : `${filteredProviders.length} providers found`}
                  </p>
                </div>
              </div>

              {/* Featured Provider */}
              {filteredProviders.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-primary">Featured Provider</span>
                  </div>
                  <ProviderCard {...filteredProviders[0]} />
                </div>
              )}

              {/* Provider Grid */}
              <div className="grid grid-cols-1 gap-6">
                {filteredProviders.length > 1 ? (
                  filteredProviders.slice(1).map((provider) => (
                    <ProviderCard key={provider.id} {...provider} />
                  ))
                ) : (
                  !loading && (
                    <p className="text-muted-foreground">No providers found with current filters.</p>
                  )
                )}
              </div>

              {/* Load More (optional pagination) */}
              {filteredProviders.length > 6 && (
                <div className="text-center mt-12">
                  <Button variant="outline" size="lg">
                    Load More Providers
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Providers;
