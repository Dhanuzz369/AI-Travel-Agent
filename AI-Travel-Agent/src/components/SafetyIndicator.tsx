import { Shield, AlertTriangle, AlertCircle } from "lucide-react";

type SafetyLevel = "safe" | "caution" | "warning";

interface SafetyIndicatorProps {
  level: SafetyLevel;
  message?: string;
}

export const SafetyIndicator = ({ level, message }: SafetyIndicatorProps) => {
  const config = {
    safe: {
      icon: Shield,
      bg: "bg-success/10",
      border: "border-success/20",
      text: "text-success",
      label: "Safe to Travel",
    },
    caution: {
      icon: AlertTriangle,
      bg: "bg-warning/10",
      border: "border-warning/20",
      text: "text-warning",
      label: "Exercise Caution",
    },
    warning: {
      icon: AlertCircle,
      bg: "bg-destructive/10",
      border: "border-destructive/20",
      text: "text-destructive",
      label: "Not Recommended",
    },
  };

  const { icon: Icon, bg, border, text, label } = config[level];

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${bg} border ${border}`}>
      <Icon className={`w-5 h-5 ${text}`} />
      <div>
        <p className={`font-semibold ${text}`}>{label}</p>
        {message && (
          <p className="text-sm text-muted-foreground mt-0.5">{message}</p>
        )}
      </div>
    </div>
  );
};
