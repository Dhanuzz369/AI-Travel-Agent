import { AlertTriangle, Shield, Umbrella, Thermometer } from "lucide-react";

interface SafetyTipsProps {
  weatherCondition: "rain" | "heat" | "cold" | "wind" | "general";
  tips: string[];
}

const iconMap = {
  rain: Umbrella,
  heat: Thermometer,
  cold: Thermometer,
  wind: Shield,
  general: AlertTriangle,
};

const colorMap = {
  rain: "text-blue-500",
  heat: "text-red-500", 
  cold: "text-blue-600",
  wind: "text-gray-500",
  general: "text-yellow-500",
};

export const SafetyTips = ({ weatherCondition, tips }: SafetyTipsProps) => {
  const Icon = iconMap[weatherCondition];
  const iconColor = colorMap[weatherCondition];

  return (
    <div className="glass-card rounded-2xl p-6 shadow-card border-l-4 border-l-warning">
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`w-6 h-6 ${iconColor}`} />
        <h3 className="text-lg font-semibold text-foreground">Travel Safety Tips</h3>
      </div>
      <ul className="space-y-2">
        {tips.map((tip, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="w-1.5 h-1.5 bg-warning rounded-full mt-2 flex-shrink-0" />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
};