import { Sparkles } from "lucide-react";
import { WeatherScore } from "./WeatherScore";
import { RainIndicator } from "./RainIndicator";
import { SafetyIndicator } from "./SafetyIndicator";
import { ReasoningList } from "./ReasoningList";
import { DestinationCard } from "./DestinationCard";
import { SightseeingLocations } from "./SightseeingLocations";

interface Destination {
  name: string;
  weatherSummary: string;
  weatherType: "sunny" | "cloudy" | "rainy" | "partly-cloudy" | "snow" | "windy";
  bestActivity: string;
  temperature: string;
  budget: string;
  safetyNote: string;
  imageUrl?: string;
}

interface Alternative {
  name: string;
  reason: string;
  budget: string;
}

interface BudgetBreakdown {
  total: number;
  transport: number;
  accommodation: number;
  food: number;
  activities: number;
  miscellaneous: number;
}

interface AIResponseProps {
  answer: string;
  weatherScore: number;
  rainProbability: number;
  safetyLevel: "safe" | "caution" | "warning";
  safetyMessage?: string;
  budgetBreakdown?: BudgetBreakdown;
  reasoning: { icon: "weather" | "season" | "temperature" | "humidity" | "wind" | "rain"; text: string }[];
  destinations: Destination[];
  sightseeingLocations?: Array<{
    name: string;
    type: string;
    description: string;
    bestTime: string;
    entryFee: string;
    duration: string;
    weatherSuitability: 'excellent' | 'good' | 'fair' | 'poor';
  }>;
  alternatives?: Alternative[];
  bestTimeAdvice?: string;
}

export const AIResponse = ({
  answer,
  weatherScore,
  rainProbability,
  safetyLevel,
  safetyMessage,
  budgetBreakdown,
  reasoning,
  destinations,
  sightseeingLocations,
  alternatives,
  bestTimeAdvice,
}: AIResponseProps) => {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-fade-in">
      {/* AI Answer */}
      <div className="glass-card rounded-2xl p-6 shadow-card">
        <div className="flex items-start gap-3 mb-4">
          <div className="flex-shrink-0 w-8 h-8 gradient-sky rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-medium text-muted-foreground pt-1.5">AI Travel Assistant</span>
        </div>
        <p className="text-lg leading-relaxed text-foreground">{answer}</p>
      </div>

      {/* Score, Rain, and Safety Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-6 shadow-card flex justify-center">
          <WeatherScore score={weatherScore} label="Weather Suitability" />
        </div>
        <div className="glass-card rounded-2xl p-6 shadow-card flex justify-center">
          <RainIndicator rainProbability={rainProbability} />
        </div>
        <div className="glass-card rounded-2xl p-6 shadow-card flex items-center">
          <SafetyIndicator level={safetyLevel} message={safetyMessage} />
        </div>
      </div>

      {/* Reasoning */}
      <div className="glass-card rounded-2xl p-6 shadow-card">
        <ReasoningList items={reasoning} />
      </div>

      {/* Budget Breakdown */}
      {budgetBreakdown && (
        <div className="glass-card rounded-2xl p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-gradient-sky rounded-full"></span>
            Budget Breakdown (₹{budgetBreakdown.total.toLocaleString()})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">₹{budgetBreakdown.transport.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Transport</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">₹{budgetBreakdown.accommodation.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Stay</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">₹{budgetBreakdown.food.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Food</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">₹{budgetBreakdown.activities.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Activities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">₹{budgetBreakdown.miscellaneous.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Misc</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">₹{(10000 - budgetBreakdown.total).toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Savings</div>
            </div>
          </div>
        </div>
      )}

      {/* Sightseeing Locations */}
      {sightseeingLocations && sightseeingLocations.length > 0 && (
        <SightseeingLocations locations={sightseeingLocations} />
      )}

      {/* Destinations */}
      {destinations.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Recommended Destinations</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {destinations.map((destination, index) => (
              <div
                key={destination.name}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <DestinationCard {...destination} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alternatives */}
      {alternatives && alternatives.length > 0 && (
        <div className="glass-card rounded-2xl p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Alternative Destinations</h3>
          <div className="space-y-3">
            {alternatives.map((alt, index) => (
              <div key={alt.name} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <div className="font-medium text-foreground">{alt.name}</div>
                  <div className="text-sm text-muted-foreground">{alt.reason}</div>
                </div>
                <div className="text-sm font-semibold text-primary">{alt.budget}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Best Time Advice */}
      {bestTimeAdvice && (
        <div className="glass-card rounded-2xl p-6 shadow-card border-l-4 border-l-primary">
          <h3 className="text-lg font-semibold text-foreground mb-2">Best Time to Visit</h3>
          <p className="text-muted-foreground">{bestTimeAdvice}</p>
        </div>
      )}
    </div>
  );
};
