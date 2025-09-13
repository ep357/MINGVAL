import React from 'react';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';

interface FilterOption {
  id: string;
  label: string;
  icon?: string;
  active?: boolean;
}

interface FilterSliderProps {
  filters: FilterOption[];
  onFilterChange: (filterId: string) => void;
  className?: string;
}

const FilterSlider: React.FC<FilterSliderProps> = ({ filters, onFilterChange, className }) => {
  return (
    <div className={cn("flex gap-2 overflow-x-auto pb-2 scrollbar-hide", className)}>
      {filters.map((filter) => (
        <Badge
          key={filter.id}
          variant={filter.active ? "default" : "secondary"}
          className={cn(
            "cursor-pointer whitespace-nowrap transition-all duration-200 hover:scale-105",
            filter.active
              ? "bg-purple-600 hover:bg-purple-700 text-white"
              : "bg-purple-100 hover:bg-purple-200 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50"
          )}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.icon && <span className="mr-1">{filter.icon}</span>}
          {filter.label}
        </Badge>
      ))}
    </div>
  );
};

export default FilterSlider;