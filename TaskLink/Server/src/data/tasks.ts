// This file acts like a tiny "database" that lives in memory.
// We store all tasks inside this file while the server is running.
// When the server stops, the data resets, just like clearing a whiteboard.

import { Task } from "../models/Task";

// This array will hold all our tasks.
// Example: [{ id: 1, title: "Do homework", completed: false, createdAt: "..." }]
export const tasks: Task[] = [];

// This helps us create unique ID numbers for each task.
// The first task will be ID 1, the next task will be ID 2, and so on.
let nextId = 1;

/**
 * This function gives us the next unique ID number.
 * You can imagine it like pulling the next ticket number at a deli counter.
 */
export function getNextId(): number {
  const idToReturn = nextId; // Give out the current ID
  nextId += 1;               // Then increase the counter for next time
  return idToReturn;
}
