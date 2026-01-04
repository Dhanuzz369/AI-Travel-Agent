import { Sun, Cloud, CloudRain, CloudSun, Snowflake, Wind } from "lucide-react";

interface WeatherIconProps {
  type?: "sunny" | "cloudy" | "rainy" | "partly-cloudy" | "snow" | "windy";
  className?: string;
  animated?: boolean;
}

export const WeatherIcon = ({ 
  type = "sunny", 
  className = "", 
  animated = true 
}: WeatherIconProps) => {
  const baseClasses = `${className} ${animated ? "animate-float" : ""}`;
  
  const iconMap = {
    sunny: <Sun className={`${baseClasses} text-accent`} />,
    cloudy: <Cloud className={`${baseClasses} text-muted-foreground`} />,
    rainy: <CloudRain className={`${baseClasses} text-primary`} />,
    "partly-cloudy": <CloudSun className={`${baseClasses} text-accent`} />,
    snow: <Snowflake className={`${baseClasses} text-primary`} />,
    windy: <Wind className={`${baseClasses} text-secondary`} />,
  };

  return iconMap[type] || iconMap.sunny;
};
