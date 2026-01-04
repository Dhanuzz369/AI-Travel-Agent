import { MapPin, Clock, IndianRupee, Star, Camera, Mountain, Building, Waves, TreePine, Church } from "lucide-react";

interface SightseeingLocation {
  name: string;
  type: string;
  description: string;
  bestTime: string;
  entryFee: string;
  duration: string;
  weatherSuitability: 'excellent' | 'good' | 'fair' | 'poor';
}

interface SightseeingLocationsProps {
  locations: SightseeingLocation[];
  title?: string;
}

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'historical': return Building;
    case 'religious': return Church;
    case 'natural': return TreePine;
    case 'beach': return Waves;
    case 'hill_station': return Mountain;
    case 'cultural': return Camera;
    default: return MapPin;
  }
};

const getSuitabilityColor = (suitability: string) => {
  switch (suitability) {
    case 'excellent': return 'text-green-600 bg-green-100';
    case 'good': return 'text-blue-600 bg-blue-100';
    case 'fair': return 'text-yellow-600 bg-yellow-100';
    case 'poor': return 'text-red-600 bg-red-100';
    default: return 'text-gray-600 bg-gray-100';
  }
};

export const SightseeingLocations = ({ locations, title = "Top Sightseeing Locations" }: SightseeingLocationsProps) => {
  if (!locations || locations.length === 0) {
    return null;
  }

  return (
    <div className="glass-card rounded-2xl p-6 shadow-card">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-primary" />
        {title}
      </h3>
      
      <div className="space-y-4">
        {locations.map((location, index) => {
          const TypeIcon = getTypeIcon(location.type);
          const suitabilityColor = getSuitabilityColor(location.weatherSuitability);
          
          return (
            <div 
              key={index}
              className="border border-border rounded-xl p-4 hover:shadow-md transition-shadow duration-200"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <TypeIcon className="w-5 h-5 text-secondary" />
                  <h4 className="font-semibold text-foreground">{location.name}</h4>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${suitabilityColor}`}>
                  {location.weatherSuitability}
                </span>
              </div>
              
              {/* Description */}
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                {location.description}
              </p>
              
              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Best Time:</span>
                  <span className="font-medium">{location.bestTime}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <IndianRupee className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Entry:</span>
                  <span className="font-medium">{location.entryFee}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{location.duration}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{location.type.replace('_', ' ')}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Weather Note */}
      <div className="mt-4 p-3 bg-muted/30 rounded-lg">
        <p className="text-xs text-muted-foreground">
          <strong>Weather Note:</strong> Suitability ratings are based on current weather conditions. 
          Indoor attractions are recommended during poor weather conditions.
        </p>
      </div>
    </div>
  );
};