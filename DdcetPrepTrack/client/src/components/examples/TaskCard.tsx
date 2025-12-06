import { TaskCard } from "../TaskCard";
import type { TaskWithSubtasks } from "@shared/schema";

const mockTask: TaskWithSubtasks = {
  id: "1",
  name: "Maths Chapter 5",
  description: "Complete all lectures and practice problems",
  targetDate: new Date().toISOString().split("T")[0],
  completed: false,
  assignedToday: false,
  completedDate: null,
  parentId: null,
  subtasks: [
    {
      id: "1-1",
      name: "Lecture 1 - Introduction",
      description: "Watch the introductory video",
      targetDate: new Date().toISOString().split("T")[0],
      completed: true,
      assignedToday: false,
      parentId: "1",
      completedDate: new Date().toISOString().split("T")[0],
    },
    {
      id: "1-2",
      name: "Lecture 2 - Advanced Concepts",
      description: "Complete practice exercises",
      targetDate: new Date().toISOString().split("T")[0],
      completed: false,
      assignedToday: true,
      parentId: "1",
      completedDate: null,
    },
  ],
};

export default function TaskCardExample() {
  return (
    <div className="w-full max-w-lg">
      <TaskCard
        task={mockTask}
        onToggleComplete={(id) => console.log("Toggle complete:", id)}
        onDelete={(id) => console.log("Delete task:", id)}
        onToggleAssignToday={(id) => console.log("Toggle assign today:", id)}
        showAssignToggle={true}
      />
    </div>
  );
}
