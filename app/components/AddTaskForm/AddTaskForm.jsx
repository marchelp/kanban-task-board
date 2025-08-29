"use client";

import { TaskContext } from "@/app/context/TaskContext";
import { useState, useContext } from "react";

export default function AddTaskForm() {
  const { addTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !description.trim()) return;
    if (!title.trim() || !description.trim()) {
      setError("All fields are required!");
      return;
    }
    addTask(title.trim(), description.trim());
    setTitle("");
    setDescription("");
    setError("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
      <h3 className="font-bold text-2xl mb-4 text-gray-800">Add New Task</h3>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl flex flex-col md:flex-row gap-4 items-start md:items-center"
      >
        <div className="relative w-full md:w-1/3">
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="peer w-full border-b-2 border-gray-300 pt-5 pb-1 placeholder-transparent focus:outline-none focus:border-blue-500"
            placeholder="Task Title"
          />
          <label
            htmlFor="title"
            className="absolute left-0 top-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm peer-focus:text-blue-500"
          >
            Task Title
          </label>
          {error && !title.trim() && (
            <p className="text-red-600 text-sm mt-1">Please enter a title</p>
          )}
        </div>

        <div className="relative w-full md:w-1/3">
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="peer w-full border-b-2 border-gray-300 pt-5 pb-1 placeholder-transparent focus:outline-none focus:border-blue-500"
            placeholder="Task Description"
          />
          <label
            htmlFor="description"
            className="absolute left-0 top-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm peer-focus:text-blue-500"
          >
            Task Description
          </label>
          {error && !description.trim() && (
            <p className="text-red-600 text-sm mt-1">
              Please enter a description
            </p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-transform transform hover:scale-105"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}
