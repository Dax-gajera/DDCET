import { Link } from "wouter";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trash2, CalendarDays, ChevronRight, Layers } from "lucide-react";
import { format, isPast, isToday, parseISO } from "date-fns";
import type { TaskWithSubtasks } from "@shared/schema";

export type Task = TaskWithSubtasks;

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleAssignToday?: (id: string) => void;
  showAssignToggle?: boolean;
}

export function TaskCard({
  task,
  onToggleComplete,
  onDelete,
  onToggleAssignToday,
  showAssignToggle = false,
}: TaskCardProps) {
  const targetDate = typeof task.targetDate === 'string' 
    ? parseISO(task.targetDate) 
    : new Date(task.targetDate);
  const isOverdue = isPast(targetDate) && !isToday(targetDate) && !task.completed;
  const isDueToday = isToday(targetDate);

  const hasSubtasks = task.subtasks && task.subtasks.length > 0;
  const completedSubtasks = task.subtasks?.filter((s) => s.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;

  return (
    <Card
      className={`p-4 transition-all ${task.completed ? "opacity-60" : ""}`}
      data-testid={`card-task-${task.id}`}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggleComplete(task.id)}
          className="mt-1"
          data-testid={`checkbox-task-${task.id}`}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  className={`font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}
                  data-testid={`text-task-name-${task.id}`}
                >
                  {task.name}
                </h3>
                {hasSubtasks && (
                  <Badge variant="secondary" className="text-xs">
                    <Layers className="h-3 w-3 mr-1" />
                    {completedSubtasks}/{totalSubtasks}
                  </Badge>
                )}
              </div>
              {task.description && (
                <p
                  className="text-sm text-muted-foreground mt-1 line-clamp-2"
                  data-testid={`text-task-description-${task.id}`}
                >
                  {task.description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {showAssignToggle && onToggleAssignToday && !task.completed && !hasSubtasks && (
                <Button
                  size="sm"
                  variant={task.assignedToday ? "default" : "outline"}
                  onClick={() => onToggleAssignToday(task.id)}
                  className="text-xs"
                  data-testid={`button-assign-today-${task.id}`}
                >
                  {task.assignedToday ? "Assigned" : "Add to Today"}
                </Button>
              )}
              <Link href={`/task/${task.id}`}>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-muted-foreground"
                  data-testid={`button-open-task-${task.id}`}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDelete(task.id)}
                className="text-muted-foreground"
                data-testid={`button-delete-task-${task.id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <Badge
              variant={isOverdue ? "destructive" : isDueToday ? "default" : "secondary"}
              className="text-xs"
              data-testid={`badge-task-date-${task.id}`}
            >
              <CalendarDays className="h-3 w-3 mr-1" />
              {isOverdue
                ? "Overdue"
                : isDueToday
                  ? "Due Today"
                  : format(targetDate, "MMM d, yyyy")}
            </Badge>
            {task.assignedToday && !showAssignToggle && !hasSubtasks && (
              <Badge variant="outline" className="text-xs" data-testid={`badge-today-${task.id}`}>
                Today's Task
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
