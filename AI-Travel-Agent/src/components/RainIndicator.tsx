import { Cloud, CloudRain, Umbrella } from "lucide-react";

interface RainIndicatorProps {
  rainProbability: number;
  className?: string;
}

export const RainIndicator = ({ rainProbability, className = "" }: RainIndicatorProps) => {
  const getRainLevel = (probability: number) => {
    if (probability >= 70) return { level: 'high', color: 'text-red-500', bgColor: 'bg-red-500', icon: CloudRain };
    if (probability >= 40) return { level: 'medium', color: 'text-yellow-500', bgColor: 'bg-yellow-500', icon: Cloud };
    if (probability >= 15) return { level: 'low', color: 'text-blue-500', bgColor: 'bg-blue-500', icon: Cloud };
    return { level: 'minimal', color: 'text-green-500', bgColor: 'bg-green-500', icon: Cloud };
  };

  const getRainMessage = (probability: number) => {
    if (probability >= 70) return 'High chance of rain - carry umbrella';
    if (probability >= 40) return 'Moderate chance of rain - be prepared';
    if (probability >= 15) return 'Low chance of rain - mostly clear';
    return 'Very low chance of rain - clear skies expected';
  };

  const rainLevel = getRainLevel(rainProbability);
  const RainIcon = rainLevel.icon;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Rain Icon and Percentage */}
      <div className="flex items-center gap-2 mb-2">
        <RainIcon className={`w-6 h-6 ${rainLevel.color}`} />
        <span className="text-2xl font-bold text-foreground">{rainProbability}%</span>
      </div>
      
      {/* Rain Probability Bar */}
      <div className="w-full max-w-32 bg-muted rounded-full h-2 mb-2">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${rainLevel.bgColor}`}
          style={{ width: `${Math.min(rainProbability, 100)}%` }}
        />
      </div>
      
      {/* Rain Message */}
      <p className="text-xs text-center text-muted-foreground max-w-28">
        {getRainMessage(rainProbability)}
      </p>
      
      {/* Umbrella Icon for High Rain */}
      {rainProbability >= 60 && (
        <div className="mt-2 flex items-center gap-1 text-xs text-red-600">
          <Umbrella className="w-3 h-3" />
          <span>Umbrella needed</span>
        </div>
      )}
    </div>
  );
};