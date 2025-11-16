// This file connects URL paths (like /api/tasks)
// to the functions that actually do the work in taskController.ts.
// Think of it like a map: "When someone goes here, run this function."

import express from "express";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getStatus
} from "../controllers/taskController";

// Create a router object that knows how to
// send requests to the right functions.
const router = express.Router();

/**
 * These routes describe how users can interact with our API:
 *
 * GET    /status       → Check server health
 * GET    /tasks        → Get all tasks
 * POST   /tasks        → Create a new task
 * PUT    /tasks/:id    → Update a task
 * DELETE /tasks/:id    → Delete a task
 */

// Check if the server is alive
router.get("/status", getStatus);

// Get all tasks
router.get("/tasks", getTasks);

// Create a task
router.post("/tasks", createTask);

// Update a task by ID
router.put("/tasks/:id", updateTask);

// Delete a task by ID
router.delete("/tasks/:id", deleteTask);

// Export this router so app.ts can use it
export default router;
