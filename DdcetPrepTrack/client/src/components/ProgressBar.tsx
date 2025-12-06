import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  label: string;
  value: number;
  total: number;
  variant?: "primary" | "secondary";
  size?: "lg" | "md";
}

export function ProgressBar({
  label,
  value,
  total,
  variant = "primary",
  size = "lg",
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4">
        <span
          className={`font-medium ${size === "lg" ? "text-base" : "text-sm"}`}
          data-testid={`text-progress-label-${label.toLowerCase().replace(/\s/g, "-")}`}
        >
          {label}
        </span>
        <span
          className={`font-mono font-bold ${
            size === "lg" ? "text-2xl" : "text-xl"
          } ${variant === "primary" ? "text-primary" : "text-chart-2"}`}
          data-testid={`text-progress-percentage-${label.toLowerCase().replace(/\s/g, "-")}`}
        >
          {percentage}%
        </span>
      </div>
      <Progress
        value={percentage}
        className={`${size === "lg" ? "h-6" : "h-4"} ${
          variant === "secondary" ? "[&>div]:bg-chart-2" : ""
        }`}
        data-testid={`progress-bar-${label.toLowerCase().replace(/\s/g, "-")}`}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span data-testid={`text-progress-completed-${label.toLowerCase().replace(/\s/g, "-")}`}>
          {value} completed
        </span>
        <span data-testid={`text-progress-total-${label.toLowerCase().replace(/\s/g, "-")}`}>
          {total} total
        </span>
      </div>
    </div>
  );
}
