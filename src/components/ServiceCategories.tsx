import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Brush, 
  Wrench, 
  Scissors, 
  Home, 
  Truck, 
  Zap,
  TreePine,
  Droplets,
  PaintBucket
} from "lucide-react";

const services = [
  {
    icon: Brush,
    name: "House Cleaning",
    description: "Professional home and office cleaning services",
    color: "bg-blue-50 text-primary border-primary/20"
  },
  {
    icon: TreePine,
    name: "Gardening",
    description: "Garden maintenance, landscaping and plant care",
    color: "bg-green-50 text-success border-success/20"
  },
  {
    icon: Wrench,
    name: "Handyman",
    description: "General repairs, maintenance and installations",
    color: "bg-orange-50 text-accent-orange border-accent-orange/20"
  },
  {
    icon: PaintBucket,
    name: "Painting",
    description: "Interior and exterior painting services",
    color: "bg-purple-50 text-purple-600 border-purple-200"
  },
  {
    icon: Zap,
    name: "Electrical",
    description: "Licensed electrical repairs and installations",
    color: "bg-yellow-50 text-yellow-600 border-yellow-200"
  },
  {
    icon: Droplets,
    name: "Plumbing",
    description: "Plumbing repairs and maintenance services",
    color: "bg-cyan-50 text-cyan-600 border-cyan-200"
  },
  {
    icon: Truck,
    name: "Moving & Delivery",
    description: "Moving services and delivery assistance",
    color: "bg-indigo-50 text-indigo-600 border-indigo-200"
  },
  {
    icon: Home,
    name: "Home Security",
    description: "Security system installation and maintenance",
    color: "bg-red-50 text-red-600 border-red-200"
  },
  {
    icon: Scissors,
    name: "Beauty & Wellness",
    description: "Mobile beauty and wellness services",
    color: "bg-pink-50 text-pink-600 border-pink-200"
  }
];

const ServiceCategories = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Service Do You Need?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our wide range of professional services available across South Africa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.name} 
                className={`cursor-pointer transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 border-2 ${service.color} animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <IconComponent className="w-12 h-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <Button variant="outline" size="sm">
                    Find Providers
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary-dark text-primary-foreground px-8">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;