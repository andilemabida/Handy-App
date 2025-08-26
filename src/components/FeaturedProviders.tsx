import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import ProviderCard from "./ProviderCard";
import { BookingModal } from "./BookingModal";
import { ProviderOnboarding } from "./ProviderOnboarding";
import { useAuth } from "@/hooks/useAuth";
import { AuthModal } from "./auth/AuthModal";

const FeaturedProviders = () => {
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showProviderOnboarding, setShowProviderOnboarding] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();

  // Fetch providers from backend (after signup + approval)
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await fetch("/api/providers?status=approved"); // adjust API path
        const data = await res.json();
        setProviders(data);
      } catch (err) {
        console.error("Failed to fetch providers", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, []);

  const handleBookProvider = (provider: any) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setSelectedProvider(provider);
    setShowBookingModal(true);
  };

  const handleBecomeProvider = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setShowProviderOnboarding(true);
  };

  return (
    <>
      <section className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Service Providers
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet some of our top-rated, verified professionals across South Africa
            </p>
          </div>

          {/* Providers Grid */}
          {loading ? (
            <p className="text-center text-muted-foreground">Loading providers...</p>
          ) : providers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {providers.map((provider, index) => (
                <div
                  key={provider.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProviderCard
                    {...provider}
                    onBook={() => handleBookProvider(provider)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground mb-12">
              No providers available yet. Be the first to join!
            </p>
          )}

          {/* Always visible buttons */}
          <div className="text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <Button
                className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors"
                onClick={() => {
                  // redirect to providers listing page
                  window.location.href = "/providers";
                }}
              >
                View All Providers
              </Button>
              <Button
                variant="outline"
                className="border border-primary/20 text-primary hover:bg-primary/5 px-8 py-3 rounded-lg font-semibold transition-colors"
                onClick={handleBecomeProvider}
              >
                Become a Provider
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedProvider && (
        <BookingModal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          provider={selectedProvider}
        />
      )}

      {/* Provider Onboarding */}
      {showProviderOnboarding && (
        <ProviderOnboarding
          onComplete={() => setShowProviderOnboarding(false)}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
};

export default FeaturedProviders;
