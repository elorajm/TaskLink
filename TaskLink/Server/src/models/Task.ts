// This file describes what a "task" looks like in our program.
// Think of it like a blueprint for building objects.
// Any task we create must follow this exact shape.

export interface Task {
  // Every task gets a special ID number
  // This is how we know which task is which.
  id: number;

  // This is the text of the task.
  // Example: "Clean my room"
  title: string;

  // This tells us if the task is done or not.
  // true = finished, false = still needs to be done.
  completed: boolean;

  // This records the date and time the task was created.
  createdAt: string;
}
