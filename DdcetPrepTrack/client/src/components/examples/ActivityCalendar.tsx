import { ActivityCalendar } from "../ActivityCalendar";
import { format, subDays } from "date-fns";

const mockActivities = Array.from({ length: 90 }, (_, i) => ({
  date: format(subDays(new Date(), i), "yyyy-MM-dd"),
  count: Math.floor(Math.random() * 6),
}));

export default function ActivityCalendarExample() {
  return (
    <div className="w-full max-w-2xl">
      <ActivityCalendar activities={mockActivities} />
    </div>
  );
}
