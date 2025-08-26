import { Users, MapPin, Mail, Phone, Facebook, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  const provinces = [
    "Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", 
    "Free State", "Mpumalanga", "Limpopo", "North West", "Northern Cape"
  ];

  const services = [
    "House Cleaning", "Gardening", "Handyman", "Painting", 
    "Electrical", "Plumbing", "Moving", "Security", "Beauty"
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Handy</h3>
                <p className="text-sm text-primary-foreground/80">South Africa</p>
              </div>
            </div>
            <p className="text-primary-foreground/90 text-sm leading-relaxed">
              Connecting South African households and businesses with trusted local service providers across all 9 provinces.
            </p>
            <div className="flex gap-3">
              <Facebook className="w-5 h-5 text-primary-foreground/70 hover:text-primary-foreground cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-primary-foreground/70 hover:text-primary-foreground cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-primary-foreground/70 hover:text-primary-foreground cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a 
                    href={`#${service.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Provinces */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Coverage Areas</h4>
            <ul className="space-y-2">
              {provinces.slice(0, 6).map((province) => (
                <li key={province}>
                  <a 
                    href={`#${province.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {province}
                  </a>
                </li>
              ))}
              <li className="text-primary-foreground/60 text-sm">+ 3 more provinces</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-foreground/70" />
                <span className="text-primary-foreground/80 text-sm">+27 11 123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-foreground/70" />
                <span className="text-primary-foreground/80 text-sm">hello@handysa.co.za</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary-foreground/70 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">
                  Durban, KwaZulu-Natal<br />
                  South Africa
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/70 text-sm">
              © 2024 Handy South Africa. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#privacy" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#support" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;