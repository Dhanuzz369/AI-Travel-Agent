import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { DateToggle } from "@/components/DateToggle";
import { BudgetFilter } from "@/components/BudgetFilter";
import { LocationButton } from "@/components/LocationButton";
import { AIResponse } from "@/components/AIResponse";
import { WeatherIcon } from "@/components/WeatherIcon";
import { useToast } from "@/hooks/use-toast";
import { getCurrentWeather, getForecast, calculateWeatherScore } from "@/services/weatherService";
import { generateTravelRecommendation, AITravelResponse } from "@/services/aiService";
import { extractLocationFromQuery } from "@/services/locationService";
import { ENV } from "@/config/env";

const Index = () => {
  const [dateOption, setDateOption] = useState<"today" | "weekend" | "custom">("today");
  const [budget, setBudget] = useState<number>(10000);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [response, setResponse] = useState<AITravelResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Extract location from query
      const locationInfo = extractLocationFromQuery(query);
      
      if (!locationInfo) {
        throw new Error("Please specify a location in India (e.g., 'Jaipur', 'Goa beaches', 'Himachal hills')");
      }
      
      toast({
        title: "Analyzing location",
        description: `Found ${locationInfo.city}${locationInfo.state ? `, ${locationInfo.state}` : ''}`,
      });
      
      // Get weather data
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(locationInfo.city),
        getForecast(locationInfo.city)
      ]);
      
      toast({
        title: "Weather data retrieved",
        description: `Current: ${weatherData.temperature}°C, ${weatherData.description}`,
      });
      
      // Generate AI recommendation
      const aiResponse = await generateTravelRecommendation(
        {
          query,
          budget,
          dateOption,
          location: locationInfo.city
        },
        weatherData,
        forecastData
      );
      
      // Ensure weather score is always calculated from actual weather data
      const calculatedScore = calculateWeatherScore(weatherData, forecastData);
      aiResponse.weatherScore = calculatedScore;
      
      setResponse(aiResponse);
      setHasSearched(true);
      
      toast({
        title: "Travel recommendations ready!",
        description: `Weather score: ${calculatedScore}/100 - Found ${aiResponse.destinations.length} destinations`,
      });
      
    } catch (error) {
      console.error('Search error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unable to process your request';
      setError(errorMessage);
      
      toast({
        title: "Search failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationRequest = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            // Use reverse geocoding to get city name from coordinates
            const response = await fetch(
              `${ENV.OPENWEATHER_BASE_URL.replace('/data/2.5', '')}/geo/1.0/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&limit=1&appid=${ENV.OPENWEATHER_API_KEY}`
            );
            
            if (response.ok) {
              const data = await response.json();
              const cityName = data[0]?.name || 'your location';
              
              toast({
                title: "Location detected",
                description: `Using ${cityName} for weather data`,
              });
              
              // Auto-search for current location
              handleSearch(`Best places to visit near ${cityName} within budget`);
            } else {
              throw new Error('Unable to get location name');
            }
          } catch (error) {
            toast({
              title: "Location detected",
              description: "Using your coordinates for weather data",
            });
          }
        },
        () => {
          toast({
            title: "Location access denied",
            description: "Please enable location services to use this feature",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: "Location not supported",
        description: "Your browser doesn't support geolocation",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col">
      <Header />

      <main className="flex-1 px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          {/* Hero section */}
          {!hasSearched && (
            <div className="text-center py-12 md:py-20 animate-fade-in">
              <div className="inline-flex items-center gap-2 mb-6">
                <WeatherIcon type="sunny" className="w-12 h-12" />
                <WeatherIcon type="partly-cloudy" className="w-10 h-10" />
                <WeatherIcon type="cloudy" className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Plan your perfect
                <span className="text-gradient-sky"> Indian getaway</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                AI-powered travel recommendations for India based on real-time weather, 
                safety conditions, and your budget. Find destinations under ₹10,000.
              </p>
            </div>
          )}

          {/* Search section */}
          <div className={`space-y-6 ${hasSearched ? "pt-8" : ""}`}>
            {/* Date toggle */}
            <div className="flex justify-center">
              <DateToggle value={dateOption} onChange={setDateOption} />
            </div>

            {/* Budget filter */}
            <div className="flex justify-center">
              <BudgetFilter value={budget} onChange={setBudget} />
            </div>

            {/* Search bar */}
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>

          {/* Response section */}
          {hasSearched && !isLoading && response && (
            <div className="mt-12">
              <AIResponse {...response} />
            </div>
          )}

          {/* Error section */}
          {hasSearched && !isLoading && error && (
            <div className="mt-12">
              <div className="glass-card rounded-2xl p-6 shadow-card border-l-4 border-l-destructive">
                <h3 className="text-lg font-semibold text-destructive mb-2">Unable to Process Request</h3>
                <p className="text-muted-foreground mb-4">{error}</p>
                <div className="text-sm text-muted-foreground">
                  <p className="mb-2">Try these examples:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>"Plan Jaipur trip under 10k"</li>
                    <li>"Goa beaches this weekend budget 8k"</li>
                    <li>"Best hill stations in Himachal under 15k"</li>
                    <li>"Kerala backwaters 2 days budget 12k"</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Loading state */}
          {isLoading && (
            <div className="mt-12 flex flex-col items-center gap-4 animate-fade-in">
              <div className="relative">
                <div className="w-16 h-16 gradient-sky rounded-full animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <WeatherIcon type="sunny" className="w-8 h-8" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground animate-pulse mb-2">
                  Analyzing weather patterns and finding budget-friendly destinations...
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground/70">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <LocationButton onClick={handleLocationRequest} />
      <Footer />
    </div>
  );
};

export default Index;
