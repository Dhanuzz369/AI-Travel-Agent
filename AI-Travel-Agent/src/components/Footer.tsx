import { Info } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full py-6 px-4 mt-auto">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <Info className="w-4 h-4" />
          <p>Suggestions based on real-time weather data. Always verify conditions before travel.</p>
        </div>
      </div>
    </footer>
  );
};
