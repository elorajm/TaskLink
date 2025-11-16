// This file contains all the "brain work" for our API.
// These functions decide what happens when someone creates,
// reads, updates, or deletes a task.

import { Request, Response } from "express";
import { Task } from "../models/Task";
import { tasks, getNextId } from "../data/tasks";

/**
 * A simple recursive function that counts how many tasks are completed.
 * Recursion means a function calls itself over and over until it is done.
 * Think of it like walking down a line of dominos one by one.
 */
function countCompletedTasksRecursively(items: Task[], index: number = 0): number {
  // Base case: If we reached the end of the list, stop.
  if (index >= items.length) {
    return 0;
  }

  // If this task is completed, count 1. Otherwise, count 0.
  const currentValue = items[index].completed ? 1 : 0;

  // Move to the next task by calling this same function again.
  return currentValue + countCompletedTasksRecursively(items, index + 1);
}

/**
 * GET /api/tasks
 * Sends back all tasks to whoever asked for them.
 */
export function getTasks(req: Request, res: Response): void {
  const completedCount = countCompletedTasksRecursively(tasks);
  console.log(`Completed tasks: ${completedCount}/${tasks.length}`);

  // Send the tasks as JSON
  res.json(tasks);
}

/**
 * POST /api/tasks
 * Creates a brand-new task.
 */
export function createTask(req: Request, res: Response): void {
  const { title } = req.body;

  // If the user didn't send a title, we send an error.
  if (!title || typeof title !== "string") {
    res.status(400).json({ error: "Title is required and must be a string." });
    return;
  }

  // Build a new task object
  const newTask: Task = {
    id: getNextId(),                  // Give it a unique ID
    title: title.trim(),              // Remove extra spaces
    completed: false,                 // New tasks always start unfinished
    createdAt: new Date().toISOString() // Save the creation time
  };

  // Save the task in our "database"
  tasks.push(newTask);

  // Show the new task to the user
  res.status(201).json(newTask);
}

/**
 * PUT /api/tasks/:id
 * Updates a task (title and/or completed).
 */
export function updateTask(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const { title, completed } = req.body;

  // Find the task with the matching ID
  const task = tasks.find(t => t.id === id);

  // If no task exists with that ID, send an error.
  if (!task) {
    res.status(404).json({ error: "Task not found." });
    return;
  }

  // Update title if provided
  if (typeof title === "string") {
    task.title = title.trim();
  }

  // Update completed if provided
  if (typeof completed === "boolean") {
    task.completed = completed;
  }

  // Send back the updated task
  res.json(task);
}

/**
 * DELETE /api/tasks/:id
 * Removes a task completely from the list.
 */
export function deleteTask(req: Request, res: Response): void {
  const id = Number(req.params.id);

  // Find the position of the task in the array
  const index = tasks.findIndex(t => t.id === id);

  // If we can't find it, send an error.
  if (index === -1) {
    res.status(404).json({ error: "Task not found." });
    return;
  }

  // Remove the task from the array
  const deletedTask = tasks.splice(index, 1)[0];

  // Show the deleted task in the response
  res.json(deletedTask);
}

/**
 * GET /api/status
 * Sends back basic information about the server.
 * This is useful to check if the server is alive.
 */
export function getStatus(req: Request, res: Response): void {
  const uptimeSeconds = process.uptime();

  res.json({
    message: "TaskLink API is running.",
    totalTasks: tasks.length,
    completedTasks: countCompletedTasksRecursively(tasks),
    uptimeSeconds
  });
}
