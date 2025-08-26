import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Navigation } from "lucide-react";

// South African provinces and major cities/towns
const provinces = {
  "gauteng": {
    name: "Gauteng",
    cities: ["Johannesburg", "Pretoria", "Soweto", "Sandton", "Randburg", "Roodepoort", "Germiston", "Benoni", "Boksburg", "Krugersdorp"]
  },
  "western-cape": {
    name: "Western Cape",
    cities: ["Cape Town", "Stellenbosch", "George", "Worcester", "Paarl", "Mossel Bay", "Hermanus", "Swellendam", "Oudtshoorn", "Caledon"]
  },
  "kwazulu-natal": {
    name: "KwaZulu-Natal",
    cities: ["Durban", "Pietermaritzburg", "Richards Bay", "Newcastle", "Ladysmith", "Pinetown", "Chatsworth", "Umlazi", "Phoenix", "Empangeni"]
  },
  "eastern-cape": {
    name: "Eastern Cape",
    cities: ["Port Elizabeth", "East London", "Uitenhage", "King William's Town", "Mdantsane", "Bisho", "Mthatha", "Grahamstown", "Queenstown", "Bhisho"]
  },
  "free-state": {
    name: "Free State",
    cities: ["Bloemfontein", "Welkom", "Kroonstad", "Bethlehem", "Sasolburg", "Virginia", "Parys", "Odendaalsrus", "Phuthaditjhaba", "Harrismith"]
  },
  "mpumalanga": {
    name: "Mpumalanga",
    cities: ["Nelspruit", "Witbank", "Middelburg", "Secunda", "Ermelo", "Standerton", "Bethal", "Barberton", "White River", "Hazyview"]
  },
  "limpopo": {
    name: "Limpopo",
    cities: ["Polokwane", "Thohoyandou", "Lebowakgomo", "Giyani", "Louis Trichardt", "Tzaneen", "Phalaborwa", "Mokopane", "Bela-Bela", "Thabazimbi"]
  },
  "north-west": {
    name: "North West",
    cities: ["Mahikeng", "Rustenburg", "Klerksdorp", "Potchefstroom", "Brits", "Vryburg", "Lichtenburg", "Zeerust", "Christiana", "Taung"]
  },
  "northern-cape": {
    name: "Northern Cape",
    cities: ["Kimberley", "Upington", "Kuruman", "De Aar", "Springbok", "Alexander Bay", "Calvinia", "Carnarvon", "Colesberg", "Hanover"]
  }
};

const LocationSelector = () => {
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [usingGPS, setUsingGPS] = useState(false);

const handleUseGPS = () => {
  if ("geolocation" in navigator) {
    setUsingGPS(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Call a reverse geocoding API (like Nominatim or Google Maps)
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
          );
          const data = await response.json();

          const city = data.address.city || data.address.town || data.address.village;
          const province = data.address.state;

          console.log("Detected city:", city);
          console.log("Detected province:", province);

          // match against your provinces object
          const provinceKey = Object.keys(provinces).find(
            (key) => provinces[key as keyof typeof provinces].name === province
          );

          if (provinceKey) {
            setSelectedProvince(provinceKey);

            const matchedCity = provinces[provinceKey as keyof typeof provinces].cities.find(
              (c) => c.toLowerCase() === city?.toLowerCase()
            );

            if (matchedCity) {
              setSelectedCity(matchedCity.toLowerCase().replace(/\s+/g, "-"));
            }
          }
        } catch (err) {
          console.error("Reverse geocoding failed", err);
        }

        setUsingGPS(false);
      },
      (error) => {
        console.error("Error getting location:", error.message);
        setUsingGPS(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  } else {
    console.error("Geolocation not supported.");
  }
};



  return (
    <section className="py-16 px-4 bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-elevated animate-slide-up">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl md:text-3xl font-bold flex items-center justify-center gap-2">
              <MapPin className="w-8 h-8 text-primary" />
              Choose Your Location
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Select your province and city to find local service providers
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Province</label>
                <Select onValueChange={setSelectedProvince} value={selectedProvince}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a province" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(provinces).map(([key, province]) => (
                      <SelectItem key={key} value={key}>
                        {province.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">City / Town</label>
                <Select
                  onValueChange={setSelectedCity}
                  value={selectedCity}
                  disabled={!selectedProvince}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a city" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedProvince && provinces[selectedProvince as keyof typeof provinces]?.cities.map((city) => (
                      <SelectItem key={city} value={city.toLowerCase().replace(/\s+/g, '-')}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Button
                size="lg"
                disabled={!selectedProvince || !selectedCity}
                className="bg-primary hover:bg-primary-dark text-primary-foreground px-8"
              >
                Find Local Providers
              </Button>

              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="h-px bg-border flex-1 w-8"></div>
                <span className="text-sm">or</span>
                <div className="h-px bg-border flex-1 w-8"></div>
              </div>

              <Button
                variant="outline"
                size="lg"
                onClick={handleUseGPS}
                className="border-primary/20 text-primary hover:bg-primary/5 px-8"
              >
                <Navigation className="w-4 h-4 mr-2" />
                Use My GPS Location
              </Button>
            </div>

            {usingGPS && (
              <div className="text-center p-4 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-success font-medium">📍 Detecting your location...</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Make sure location services are enabled
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default LocationSelector;