import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { WeatherIcon } from "./WeatherIcon";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

export const SearchBar = ({ onSearch, isLoading = false }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500" />
        
        {/* Main input container */}
        <div className="relative glass-card rounded-2xl shadow-card overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4">
            {/* Animated weather icon */}
            <div className="flex-shrink-0">
              <WeatherIcon type="partly-cloudy" className="w-6 h-6" />
            </div>
            
            {/* Input */}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Plan Jaipur trip under 10k, Best hill stations this weekend..."
              className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-base font-normal"
              disabled={isLoading}
            />
            
            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="flex-shrink-0 gradient-sky text-primary-foreground p-2.5 rounded-xl hover:opacity-90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-soft"
            >
              {isLoading ? (
                <Sparkles className="w-5 h-5 animate-pulse" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Hint text */}
      <p className="text-center text-muted-foreground text-sm mt-3">
        Try: "Goa beaches under 8k this weekend" or "Himachal hill stations budget 10k"
      </p>
    </form>
  );
};
