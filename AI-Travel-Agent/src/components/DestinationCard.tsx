import { MapPin, CloudSun, Compass, IndianRupee, Shield } from "lucide-react";
import { WeatherIcon } from "./WeatherIcon";

interface DestinationCardProps {
  name: string;
  weatherSummary: string;
  weatherType: "sunny" | "cloudy" | "rainy" | "partly-cloudy" | "snow" | "windy";
  bestActivity: string;
  temperature: string;
  budget: string;
  safetyNote: string;
  imageUrl?: string;
}

export const DestinationCard = ({
  name,
  weatherSummary,
  weatherType,
  bestActivity,
  temperature,
  budget,
  safetyNote,
  imageUrl,
}: DestinationCardProps) => {
  return (
    <div className="group glass-card rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
      {/* Image section */}
      <div className="relative h-36 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <WeatherIcon type={weatherType} className="w-16 h-16 opacity-50" animated={false} />
          </div>
        )}
        
        {/* Temperature badge */}
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold">
          {temperature}
        </div>
        
        {/* Map icon */}
        <button className="absolute bottom-3 right-3 w-8 h-8 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <MapPin className="w-4 h-4 text-primary" />
        </button>
      </div>
      
      {/* Content section */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-lg text-foreground">{name}</h3>
          <WeatherIcon type={weatherType} className="w-5 h-5" animated={false} />
        </div>
        
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <CloudSun className="w-4 h-4" />
          <span>{weatherSummary}</span>
        </div>
        
        <div className="flex items-center gap-2 text-secondary text-sm font-medium">
          <Compass className="w-4 h-4" />
          <span>{bestActivity}</span>
        </div>

        <div className="flex items-center gap-2 text-primary text-sm font-semibold">
          <IndianRupee className="w-4 h-4" />
          <span>{budget}</span>
        </div>

        <div className="flex items-center gap-2 text-success text-xs">
          <Shield className="w-3 h-3" />
          <span>{safetyNote}</span>
        </div>
      </div>
    </div>
  );
};
