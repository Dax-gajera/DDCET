import { StatsCard } from "../StatsCard";
import { CheckCircle2 } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="w-full max-w-xs">
      <StatsCard
        title="Tasks Completed"
        value={12}
        icon={CheckCircle2}
        description="This week"
      />
    </div>
  );
}
