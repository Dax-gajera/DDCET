import { TaskFilter, type FilterType } from "../TaskFilter";
import { useState } from "react";

export default function TaskFilterExample() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  return (
    <TaskFilter
      activeFilter={activeFilter}
      onFilterChange={setActiveFilter}
      counts={{ all: 15, today: 5, completed: 8, pending: 7 }}
    />
  );
}
