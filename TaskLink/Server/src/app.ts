// This is the main file of the server.
// When you run "npm run dev", this is the file that starts first.
// Its job is to set up the server, connect the routes, and begin listening
// for incoming requests (like "get all tasks" or "create task").

import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes";

// Create the app object — this represents our whole server.
const app = express();

// This is the port where our server will run.
// Go to http://localhost:3000 in a browser to talk to it.
const PORT = 3000;

// This middleware tells the server to understand JSON data.
// Without this, the server wouldn't understand request.body.
app.use(express.json());

// This middleware allows our client website to talk to our server.
// Without CORS, the browser blocks requests for safety reasons.
app.use(cors());

// All routes that start with "/api" will be handled by taskRoutes.
// Example: GET /api/tasks → go to taskRoutes to know what to do.
app.use("/api", taskRoutes);

// Start the server and print a message to the terminal.
app.listen(PORT, () => {
  console.log(`TaskLink API server running at http://localhost:${PORT}`);
});
