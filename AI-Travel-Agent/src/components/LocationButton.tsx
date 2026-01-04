import { MapPin } from "lucide-react";

interface LocationButtonProps {
  onClick: () => void;
  isLoading?: boolean;
}

export const LocationButton = ({ onClick, isLoading = false }: LocationButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="fixed bottom-24 right-6 md:bottom-8 md:right-8 glass-card p-4 rounded-full shadow-card hover:shadow-glow transition-all duration-300 group disabled:opacity-50"
    >
      <div className="relative">
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full gradient-sky opacity-30 animate-pulse-ring" />
        <MapPin className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
      </div>
      
      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-foreground text-background text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Use Current Location
      </span>
    </button>
  );
};
