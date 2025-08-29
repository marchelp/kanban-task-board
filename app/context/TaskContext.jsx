"use client";

import { useState, createContext } from "react";
import { v4 as uuidv4 } from "uuid";

export const TaskContext = createContext();

const data = [
  {
    id: "1",
    title: "Build login page",
    description: "Create UI for login page",
    status: "todo",
  },
  {
    id: "2",
    title: "API integration",
    description: "Integrate authentication API",
    status: "done",
  },
  {
    id: "3",
    title: "Deploy app",
    description: "Deploy to Vercel",
    status: "todo",
  },
  {
    id: "4",
    title: "Design dashboard",
    description: "Create layout for dashboard",
    status: "done",
  },
  {
    id: "5",
    title: "Write documentation",
    description: "Add setup instructions",
    status: "todo",
  },
  {
    id: "6",
    title: "Fix bugs",
    description: "Resolve UI alignment issues",
    status: "in-progress",
  },
];

export const TaskProvider = ({ children }) => {

  const [tasks, setTasks] = useState(data);

  const addTask = (title, description) => {
    setTasks((prev) => [
      ...prev,
      { id: uuidv4(), title, description, status: "todo" },
    ]);
  };

  const updateTaskStatus = (id, status) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const editTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTaskStatus, deleteTask, editTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};
