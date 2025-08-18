import { Button } from "./ui/button";
import { categories } from "../data/australian-inventions";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  inventionCounts: Record<string, number>;
}

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  inventionCounts,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => {
        const count = inventionCounts[category] || 0;
        const isSelected = selectedCategory === category;

        return (
          <Button
            key={category}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category)}
            className="relative"
          >
            {category}
            {category !== "All" && (
              <span
                className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                  isSelected
                    ? "bg-primary-foreground text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {count}
              </span>
            )}
          </Button>
        );
      })}
    </div>
  );
}
