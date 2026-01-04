import { IndianRupee } from "lucide-react";

interface BudgetFilterProps {
  value: number;
  onChange: (budget: number) => void;
}

const budgetOptions = [
  { value: 5000, label: "Under ₹5k", color: "bg-green-500" },
  { value: 8000, label: "Under ₹8k", color: "bg-blue-500" },
  { value: 10000, label: "Under ₹10k", color: "bg-purple-500" },
  { value: 15000, label: "Under ₹15k", color: "bg-orange-500" },
];

export const BudgetFilter = ({ value, onChange }: BudgetFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {budgetOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
            ${value === option.value 
              ? `${option.color} text-white shadow-lg` 
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }
          `}
        >
          <IndianRupee className="w-4 h-4" />
          {option.label}
        </button>
      ))}
    </div>
  );
};