import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Clock, Shield, CheckCircle } from "lucide-react";

interface ProviderCardProps {
  name: string;
  service: string;
  location: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  isVerified: boolean;
  isOnline: boolean;
  avatar?: string;
  skills: string[];
  responseTime: string;
  onBook?: () => void;
}

const ProviderCard = ({
  name,
  service,
  location,
  rating,
  reviewCount,
  hourlyRate,
  isVerified,
  isOnline,
  avatar,
  skills,
  responseTime,
  onBook
}: ProviderCardProps) => {
  return (
    <Card className="shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-card-border">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage src={avatar} alt={name} />
              <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                {name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            {isOnline && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-background rounded-full"></div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg truncate">{name}</h3>
              {isVerified && (
                <Shield className="w-4 h-4 text-success" />
              )}
            </div>
            
            <p className="text-primary font-medium mb-1">{service}</p>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{responseTime}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
          </div>
          <div className="text-right ml-auto">
            <div className="text-lg font-bold text-primary">R{hourlyRate}</div>
            <div className="text-xs text-muted-foreground">per hour</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{skills.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex gap-2">
          <Button 
            className="flex-1 bg-primary hover:bg-primary-dark text-primary-foreground"
            size="sm"
            onClick={onBook}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Book Now
          </Button>
          <Button variant="outline" size="sm">
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProviderCard;