import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ProgressBar } from "@/components/ProgressBar";
import { TaskCard, type Task } from "@/components/TaskCard";
import { ActivityCalendar } from "@/components/ActivityCalendar";
import { AddTaskDialog } from "@/components/AddTaskDialog";
import { TaskFilter, type FilterType } from "@/components/TaskFilter";
import { StatsCard } from "@/components/StatsCard";
import { EmptyState } from "@/components/EmptyState";
import { useTasks } from "@/lib/taskStore";
import { BookOpen, Target, CheckCircle2, Clock, Flame } from "lucide-react";
import { format, isToday, parseISO } from "date-fns";

function flattenTasks(tasks: Task[]): Task[] {
  const result: Task[] = [];
  for (const task of tasks) {
    result.push(task);
    if (task.subtasks && task.subtasks.length > 0) {
      result.push(...flattenTasks(task.subtasks));
    }
  }
  return result;
}

function countTasks(tasks: Task[]): { total: number; completed: number } {
  let total = 0;
  let completed = 0;
  for (const task of tasks) {
    if (task.subtasks && task.subtasks.length > 0) {
      const subtaskCounts = countTasks(task.subtasks);
      total += subtaskCounts.total;
      completed += subtaskCounts.completed;
    } else {
      total += 1;
      if (task.completed) completed += 1;
    }
  }
  return { total, completed };
}

export default function Dashboard() {
  const { tasks, isLoading, addTask, toggleComplete, deleteTask, toggleAssignToday } = useTasks();
  const [filter, setFilter] = useState<FilterType>("all");

  const handleAddTask = (taskData: { name: string; description: string; targetDate: string }) => {
    addTask(taskData);
  };

  const allFlatTasks = useMemo(() => flattenTasks(tasks), [tasks]);

  const todaysTasks = useMemo(() => {
    const leafTasks = allFlatTasks.filter(
      (t) => !t.subtasks || t.subtasks.length === 0
    );
    return leafTasks.filter((t) => {
      const targetDate = typeof t.targetDate === 'string' ? parseISO(t.targetDate) : new Date(t.targetDate);
      return t.assignedToday || isToday(targetDate);
    });
  }, [allFlatTasks]);

  const completedTodaysTasks = todaysTasks.filter((t) => t.completed);

  const taskCounts = useMemo(() => countTasks(tasks), [tasks]);
  const pendingCount = taskCounts.total - taskCounts.completed;

  const filterCounts = useMemo(() => {
    const leafTasks = allFlatTasks.filter(
      (t) => !t.subtasks || t.subtasks.length === 0
    );
    return {
      all: tasks.length,
      today: todaysTasks.length,
      completed: leafTasks.filter((t) => t.completed).length,
      pending: leafTasks.filter((t) => !t.completed).length,
    };
  }, [tasks, allFlatTasks, todaysTasks]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "today":
        return tasks.filter((t) => {
          const flat = flattenTasks([t]);
          return flat.some((st) => {
            const targetDate = typeof st.targetDate === 'string' ? parseISO(st.targetDate) : new Date(st.targetDate);
            return (st.assignedToday || isToday(targetDate)) &&
              (!st.subtasks || st.subtasks.length === 0);
          });
        });
      case "completed":
        return tasks.filter((t) => {
          if (t.subtasks && t.subtasks.length > 0) {
            return t.subtasks.every((s) => s.completed);
          }
          return t.completed;
        });
      case "pending":
        return tasks.filter((t) => {
          if (t.subtasks && t.subtasks.length > 0) {
            return t.subtasks.some((s) => !s.completed);
          }
          return !t.completed;
        });
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const activities = useMemo(() => {
    const activityMap = new Map<string, number>();
    allFlatTasks.forEach((task) => {
      if (task.completedDate && (!task.subtasks || task.subtasks.length === 0)) {
        const dateStr = typeof task.completedDate === 'string' ? task.completedDate : format(new Date(task.completedDate), 'yyyy-MM-dd');
        const count = activityMap.get(dateStr) || 0;
        activityMap.set(dateStr, count + 1);
      }
    });
    return Array.from(activityMap.entries()).map(([date, count]) => ({
      date,
      count,
    }));
  }, [allFlatTasks]);

  const streak = useMemo(() => {
    let currentStreak = 0;
    const today = new Date();
    const activitySet = new Set(activities.map((a) => a.date));

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = format(checkDate, "yyyy-MM-dd");

      if (activitySet.has(dateStr)) {
        currentStreak++;
      } else if (i > 0) {
        break;
      }
    }
    return currentStreak;
  }, [activities]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-xl font-bold">DDCET</h1>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <main className="container mx-auto px-4 py-6 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold" data-testid="text-app-title">
              DDCET
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <AddTaskDialog onAddTask={handleAddTask} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-8">
        <section className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Total Tasks"
              value={taskCounts.total}
              icon={Target}
            />
            <StatsCard
              title="Completed"
              value={taskCounts.completed}
              icon={CheckCircle2}
            />
            <StatsCard
              title="Pending"
              value={pendingCount}
              icon={Clock}
            />
            <StatsCard
              title="Current Streak"
              value={`${streak} day${streak !== 1 ? "s" : ""}`}
              icon={Flame}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <ProgressBar
                label="Overall Exam Progress"
                value={taskCounts.completed}
                total={taskCounts.total}
                variant="primary"
                size="lg"
              />
            </Card>
            <Card className="p-6">
              <ProgressBar
                label="Today's Progress"
                value={completedTodaysTasks.length}
                total={todaysTasks.length}
                variant="secondary"
                size="md"
              />
            </Card>
          </div>
        </section>

        <section>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
              <CardTitle className="text-lg">Activity Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityCalendar activities={activities} />
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Tasks</h2>
            <TaskFilter
              activeFilter={filter}
              onFilterChange={setFilter}
              counts={filterCounts}
            />
          </div>

          {filteredTasks.length === 0 ? (
            <Card>
              <CardContent className="p-0">
                <EmptyState
                  title={filter === "all" ? "No tasks yet" : `No ${filter} tasks`}
                  description={
                    filter === "all"
                      ? "Add your first task to start tracking your exam preparation progress."
                      : `You don't have any ${filter} tasks at the moment.`
                  }
                />
              </CardContent>
            </Card>
          ) : (
            <ScrollArea className="h-[500px]">
              <div className="space-y-3 pr-4">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={toggleComplete}
                    onDelete={deleteTask}
                    onToggleAssignToday={toggleAssignToday}
                    showAssignToggle={!task.completed && (!task.subtasks || task.subtasks.length === 0)}
                  />
                ))}
              </div>
            </ScrollArea>
          )}
        </section>
      </main>
    </div>
  );
}
