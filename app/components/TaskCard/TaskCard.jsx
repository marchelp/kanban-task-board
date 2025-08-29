"use client";

import { useState, useContext } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { TaskContext } from "@/app/context/TaskContext";

export default function TaskCard({ task }) {
  const { deleteTask, editTask } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [error, setError] = useState("");

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: task.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const statusColors = {
    todo: "bg-blue-100",
    "in-progress": "bg-yellow-100",
    done: "bg-green-100",
  };

  const bgColor = statusColors[task.status];

  const stopPropagation = (e) => e.stopPropagation();

  const handleEdit = () => {
    if (!title.trim() || !description.trim()) {
      setError("All fields are required!");
      return;
    }
    editTask(task.id, { title: title.trim(), description: description.trim() });
    setError("");
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...(!isEditing ? listeners : {})}
      style={style}
      className={`relative m-3 p-3 ${bgColor} rounded-lg shadow cursor-grab ${
        isEditing ? "cursor-auto" : "active:cursor-grabbing"
      }`}
    >
      {!isEditing && (
        <button
          onClick={(e) => {
            stopPropagation(e);
            deleteTask(task.id);
          }}
          onPointerDown={stopPropagation}
          className="absolute top-1 right-1 w-6 h-6 text-black rounded-full flex items-center justify-center hover:bg-gray-300"
        >
          x
        </button>
      )}

      {isEditing ? (
        <div>
          <label className="text-sm font-medium">Title</label>
          <input
            className="w-full border-b p-1 mb-1 focus:outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            onPointerDown={stopPropagation}
          />
          <label className="text-sm font-medium">Description</label>
          <input
            className="w-full border-b p-1 mb-1 focus:outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            onPointerDown={stopPropagation}
          />
          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                stopPropagation(e);
                handleEdit();
              }}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={(e) => {
                stopPropagation(e);
                setIsEditing(false);
                setError("");
              }}
              className="bg-gray-400 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h3 className="font-semibold">{task.title}</h3>
          <p className="text-sm text-gray-600 mb-3">{task.description}</p>

          <div className="flex justify-start">
            <button
              onClick={(e) => {
                stopPropagation(e);
                setIsEditing(true);
              }}
              onPointerDown={stopPropagation}
              className="text-black py-1 rounded-xl flex items-center gap-1 hover:bg-gray-300 px-2"
            >
              ✎ Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
