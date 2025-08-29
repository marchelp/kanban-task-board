"use client";

import { useDroppable } from "@dnd-kit/core";
import TaskCard from "../TaskCard/TaskCard";

export default function KanbanColumn({ id, title, tasks, status }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  const statusColors = {
    "todo": {
      border: "border-blue-100",
      bg: "bg-blue-100"
    },
    "in-progress": {
      border: "border-yellow-100",
      bg: "bg-yellow-100"
    },
    "done": {
      border: "border-green-100",
      bg: "bg-green-100"
    }
  };

  const borderColor = statusColors[status].border;
  const headerColor = statusColors[status].bg;

  return (
    <div
      ref={setNodeRef}
      className={`rounded-lg shadow-md min-h-[300px] border-2 ${borderColor} transition-colors ${
        isOver ? headerColor : "bg-gray-50"
      }`}
    >
      <h2 className={`${headerColor} text-lg font-bold py-2 px-5 rounded`}>{title}</h2>
      <div className="h-[2px] bg-gray-400 mb-3 rounded"></div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
