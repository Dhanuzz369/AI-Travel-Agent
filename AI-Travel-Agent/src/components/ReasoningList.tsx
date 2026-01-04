import { Sun, Calendar, ThermometerSun, Droplets, Wind, CloudRain } from "lucide-react";

interface ReasoningItem {
  icon: "weather" | "season" | "temperature" | "humidity" | "wind" | "rain";
  text: string;
}

interface ReasoningListProps {
  items: ReasoningItem[];
}

export const ReasoningList = ({ items }: ReasoningListProps) => {
  const iconMap = {
    weather: Sun,
    season: Calendar,
    temperature: ThermometerSun,
    humidity: Droplets,
    wind: Wind,
    rain: CloudRain,
  };

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
        Why This Recommendation
      </h4>
      <ul className="space-y-2.5">
        {items.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <li 
              key={index}
              className="flex items-start gap-3 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed pt-1">
                {item.text}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
