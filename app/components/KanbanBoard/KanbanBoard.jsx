"use client";

import { DndContext } from "@dnd-kit/core";
import { TaskContext } from "@/app/context/TaskContext";
import KanbanColumn from "../KanbanColumn/KanbanColumn";
import { useContext } from "react";

export default function KanbanBoard() {
  const {tasks, updateTaskStatus} = useContext(TaskContext);

  const columns = [
    { id: "todo", title: "Todo" },
    { id: "in-progress", title: "In Progress" },
    { id: "done", title: "Done" },
  ];

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id; // id of the task being dragged
    const newStatus = over.id; // id of the column where the task is dropped

    updateTaskStatus(taskId, newStatus);
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
        {columns.map((col) => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            title={col.title}
            status={col.id}
            tasks={tasks.filter((task) => task.status === col.id)}
          />
        ))}
      </div>
    </DndContext>
  );
}
