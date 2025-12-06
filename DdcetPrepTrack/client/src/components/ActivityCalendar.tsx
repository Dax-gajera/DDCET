import { useMemo } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { format, subDays, startOfWeek, addDays } from "date-fns";

interface DayActivity {
  date: string;
  count: number;
}

interface ActivityCalendarProps {
  activities: DayActivity[];
}

export function ActivityCalendar({ activities }: ActivityCalendarProps) {
  const weeks = useMemo(() => {
    const today = new Date();
    const numWeeks = 26;
    const activityMap = new Map(activities.map((a) => [a.date, a.count]));

    const startDate = startOfWeek(subDays(today, (numWeeks - 1) * 7), { weekStartsOn: 0 });
    const result: { date: Date; count: number }[][] = [];

    for (let week = 0; week < numWeeks; week++) {
      const weekDays: { date: Date; count: number }[] = [];
      for (let day = 0; day < 7; day++) {
        const currentDate = addDays(startDate, week * 7 + day);
        if (currentDate <= today) {
          const dateStr = format(currentDate, "yyyy-MM-dd");
          weekDays.push({
            date: currentDate,
            count: activityMap.get(dateStr) || 0,
          });
        }
      }
      if (weekDays.length > 0) {
        result.push(weekDays);
      }
    }

    return result;
  }, [activities]);

  const getIntensityClass = (count: number) => {
    if (count === 0) return "bg-muted";
    if (count <= 2) return "bg-primary/30";
    if (count <= 4) return "bg-primary/60";
    return "bg-primary";
  };

  const dayLabels = ["Sun", "", "Tue", "", "Thu", "", "Sat"];

  return (
    <div className="space-y-2" data-testid="activity-calendar">
      <div className="flex gap-1">
        <div className="flex flex-col gap-1 text-xs text-muted-foreground pr-2 justify-between">
          {dayLabels.map((label, i) => (
            <span key={i} className="h-3 flex items-center">
              {label}
            </span>
          ))}
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map(({ date, count }) => (
                <Tooltip key={date.toISOString()}>
                  <TooltipTrigger asChild>
                    <div
                      className={`w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-110 ${getIntensityClass(count)}`}
                      data-testid={`calendar-day-${format(date, "yyyy-MM-dd")}`}
                    />
                  </TooltipTrigger>
                  <TooltipContent side="top" className="text-xs">
                    <p className="font-medium">{format(date, "MMM d, yyyy")}</p>
                    <p className="text-muted-foreground">
                      {count} task{count !== 1 ? "s" : ""} completed
                    </p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-muted" />
          <div className="w-3 h-3 rounded-sm bg-primary/30" />
          <div className="w-3 h-3 rounded-sm bg-primary/60" />
          <div className="w-3 h-3 rounded-sm bg-primary" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
