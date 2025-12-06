import { useMemo } from "react";
import { useParams, Link, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { AddTaskDialog } from "@/components/AddTaskDialog";
import { TaskCard } from "@/components/TaskCard";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTasks } from "@/lib/taskStore";
import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  BookOpen,
  Layers,
} from "lucide-react";
import { format, isPast, isToday, parseISO } from "date-fns";

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { tasks, isLoading, getTaskById, getTaskPath, addTask, toggleComplete, deleteTask, toggleAssignToday } = useTasks();

  const task = getTaskById(id || "");
  const taskPath = useMemo(() => getTaskPath(id || ""), [id, tasks, getTaskPath]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9" />
              <div className="p-2 rounded-lg bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-xl font-bold">DDCET</h1>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <main className="container mx-auto px-4 py-6 space-y-6">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-48" />
          <Skeleton className="h-64" />
        </main>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">Task not found</h2>
          <p className="text-muted-foreground mb-4">
            This task may have been deleted.
          </p>
          <Link href="/">
            <Button>Go back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const targetDate = typeof task.targetDate === 'string' 
    ? parseISO(task.targetDate) 
    : new Date(task.targetDate);
  const isOverdue = isPast(targetDate) && !isToday(targetDate) && !task.completed;
  const isDueToday = isToday(targetDate);

  const hasSubtasks = task.subtasks && task.subtasks.length > 0;
  const completedSubtasks = task.subtasks?.filter((s) => s.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;
  const progressPercentage = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  const handleAddSubtask = (taskData: { name: string; description: string; targetDate: string }) => {
    addTask(taskData, task.id);
  };

  const handleDelete = (taskId: string) => {
    if (taskId === task.id) {
      const parentId = taskPath.length > 1 ? taskPath[taskPath.length - 2].id : null;
      deleteTask(taskId);
      if (parentId) {
        navigate(`/task/${parentId}`);
      } else {
        navigate("/");
      }
    } else {
      deleteTask(taskId);
    }
  };

  const targetDateStr = typeof task.targetDate === 'string' 
    ? task.targetDate.split('T')[0] 
    : format(new Date(task.targetDate), 'yyyy-MM-dd');

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back-home">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="p-2 rounded-lg bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold" data-testid="text-app-title">
              DDCET
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground flex-wrap">
          <Link href="/">
            <span className="hover:text-foreground cursor-pointer" data-testid="breadcrumb-home">
              Home
            </span>
          </Link>
          {taskPath.map((pathTask, index) => (
            <span key={pathTask.id} className="flex items-center gap-1">
              <ChevronRight className="h-4 w-4" />
              {index === taskPath.length - 1 ? (
                <span className="text-foreground font-medium" data-testid={`breadcrumb-current-${pathTask.id}`}>
                  {pathTask.name}
                </span>
              ) : (
                <Link href={`/task/${pathTask.id}`}>
                  <span className="hover:text-foreground cursor-pointer" data-testid={`breadcrumb-${pathTask.id}`}>
                    {pathTask.name}
                  </span>
                </Link>
              )}
            </span>
          ))}
        </nav>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleComplete(task.id)}
                  className="mt-1"
                  data-testid={`checkbox-main-task`}
                />
                <div className="flex-1">
                  <CardTitle
                    className={`text-2xl ${task.completed ? "line-through text-muted-foreground" : ""}`}
                    data-testid="text-task-title"
                  >
                    {task.name}
                  </CardTitle>
                  {task.description && (
                    <p className="text-muted-foreground mt-2" data-testid="text-task-description">
                      {task.description}
                    </p>
                  )}
                </div>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(task.id)}
                data-testid="button-delete-main-task"
              >
                Delete
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <Badge
                variant={isOverdue ? "destructive" : isDueToday ? "default" : "secondary"}
                data-testid="badge-main-task-date"
              >
                <CalendarDays className="h-3 w-3 mr-1" />
                {isOverdue
                  ? `Overdue - ${format(targetDate, "MMM d, yyyy")}`
                  : isDueToday
                    ? "Due Today"
                    : `Due: ${format(targetDate, "MMM d, yyyy")}`}
              </Badge>
              {hasSubtasks && (
                <Badge variant="outline" data-testid="badge-subtask-count">
                  <Layers className="h-3 w-3 mr-1" />
                  {completedSubtasks}/{totalSubtasks} subtasks
                </Badge>
              )}
            </div>

            {hasSubtasks && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtask Progress</span>
                  <span className="font-mono font-bold text-primary">{progressPercentage}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3" data-testid="progress-subtasks" />
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Subtasks</h2>
          <AddTaskDialog
            onAddTask={handleAddSubtask}
            triggerLabel="Add Subtask"
            defaultDate={targetDateStr}
          />
        </div>

        {!hasSubtasks ? (
          <Card>
            <CardContent className="p-0">
              <EmptyState
                title="No subtasks yet"
                description="Break down this task into smaller subtasks for better tracking."
              />
            </CardContent>
          </Card>
        ) : (
          <ScrollArea className="h-[400px]">
            <div className="space-y-3 pr-4">
              {task.subtasks!.map((subtask) => (
                <TaskCard
                  key={subtask.id}
                  task={subtask}
                  onToggleComplete={toggleComplete}
                  onDelete={deleteTask}
                  onToggleAssignToday={toggleAssignToday}
                  showAssignToggle={!subtask.completed && (!subtask.subtasks || subtask.subtasks.length === 0)}
                />
              ))}
            </div>
          </ScrollArea>
        )}
      </main>
    </div>
  );
}
