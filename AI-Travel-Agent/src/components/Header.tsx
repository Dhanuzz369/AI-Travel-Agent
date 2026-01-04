import { Plane, CloudSun } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full py-6 px-4">
      <div className="max-w-3xl mx-auto flex items-center justify-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 gradient-sky rounded-xl flex items-center justify-center shadow-soft">
            <Plane className="w-5 h-5 text-primary-foreground" />
          </div>
          <CloudSun className="absolute -top-1 -right-1 w-4 h-4 text-accent animate-bounce-soft" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">WeatherWay</h1>
          <p className="text-xs text-muted-foreground">Smart Travel, Perfect Weather</p>
        </div>
      </div>
    </header>
  );
};
