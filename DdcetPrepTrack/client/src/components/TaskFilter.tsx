import { Button } from "@/components/ui/button";

export type FilterType = "all" | "today" | "completed" | "pending";

interface TaskFilterProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    today: number;
    completed: number;
    pending: number;
  };
}

export function TaskFilter({ activeFilter, onFilterChange, counts }: TaskFilterProps) {
  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "All Tasks" },
    { key: "today", label: "Today" },
    { key: "pending", label: "Pending" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="flex flex-wrap gap-2" data-testid="task-filter">
      {filters.map((filter) => (
        <Button
          key={filter.key}
          variant={activeFilter === filter.key ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange(filter.key)}
          data-testid={`button-filter-${filter.key}`}
        >
          {filter.label}
          <span className="ml-2 text-xs opacity-70">({counts[filter.key]})</span>
        </Button>
      ))}
    </div>
  );
}
