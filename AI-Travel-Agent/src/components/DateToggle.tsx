import { useState } from "react";

type DateOption = "today" | "weekend" | "custom";

interface DateToggleProps {
  value: DateOption;
  onChange: (value: DateOption) => void;
}

export const DateToggle = ({ value, onChange }: DateToggleProps) => {
  const options: { label: string; value: DateOption }[] = [
    { label: "Today", value: "today" },
    { label: "Weekend", value: "weekend" },
    { label: "Custom", value: "custom" },
  ];

  return (
    <div className="inline-flex glass-card rounded-xl p-1.5 shadow-soft">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            value === option.value
              ? "gradient-sky text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
