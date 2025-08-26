import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, MapPin, User, LogOut, Home } from "lucide-react";
import handyLogo from "@/logo.png";
import { useAuth } from "@/hooks/useAuth";
import { AuthModal } from "@/components/auth/AuthModal";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, signOut } = useAuth();

  // location state (single Header component)
  const [city, setCity] = useState<string | null>(null);
  const [province, setProvince] = useState<string | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(true);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
            );
            const data = await response.json();
            const detectedCity =
              data.address.city || data.address.town || data.address.village;
            const detectedProvince = data.address.state;

            setCity(detectedCity);
            setProvince(detectedProvince);
          } catch (err) {
            console.error("Reverse geocoding failed", err);
          } finally {
            setLoadingLocation(false);
          }
        },
        (error) => {
          console.error("Error getting location:", error.message);
          setLoadingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      console.error("Geolocation not supported.");
      setLoadingLocation(false);
    }
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg p-1">
              <img src='/logo.png' alt="Handy Logo" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">HandyZA</h1>
              <Badge variant="outline" className="text-xs border-success/30 text-success">
                South Africa
              </Badge>
            </div>
          </Link>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/services" className="text-muted-foreground hover:text-foreground transition-colors">
              Services
            </Link>
            <Link to="/providers" className="text-muted-foreground hover:text-foreground transition-colors">
              Find Providers
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              How it Works
            </Link>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>
                {loadingLocation
                  ? "Detecting..."
                  : city && province
                    ? `${city}, ${province}`
                    : "Location unavailable"}
              </span>
            </div>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">
                    <Home className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={signOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" onClick={() => setShowAuthModal(true)}>
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                <Button size="sm" onClick={() => setShowAuthModal(true)}>
                  Join as Provider
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-slide-up">
            <nav className="flex flex-col gap-4">
              <Link to="/services" className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </Link>
              <Link to="/providers" className="text-muted-foreground hover:text-foreground transition-colors">
                Find Providers
              </Link>
              <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                How it Works
              </Link>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>
                  {loadingLocation
                    ? "Detecting..."
                    : city && province
                      ? `${city}, ${province}`
                      : "Location unavailable"}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                {user ? (
                  <>
                    <Link to="/dashboard" className="w-full">
                      <Button variant="outline" size="sm" className="justify-start w-full">
                        <Home className="w-4 h-4 mr-2" />
                        Dashboard
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" onClick={signOut} className="justify-start">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" size="sm" onClick={() => setShowAuthModal(true)}>
                      <User className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                    <Button size="sm" onClick={() => setShowAuthModal(true)}>
                      Join as Provider
                    </Button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </header>
  );
};

export default Header;
