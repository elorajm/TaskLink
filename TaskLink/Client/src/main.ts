const API_URL = "http://localhost:3000/api";

/**
 * Types that match your server.
 */
interface Task {
    id: number;
    title: string;
    completed: boolean;
    createdAt: string;
}

interface StatusResponse {
    message: string;
    totalTasks: number;
    completedTasks: number;
    uptimeSeconds: number;
}

/**
 * Current state in the client.
 */
let allTasks: Task[] = [];

type Filter = "all" | "active" | "completed";
type SortMode = "newest" | "oldest" | "az" | "za";

let currentFilter: Filter = "all";
let currentSort: SortMode = "newest";

/**
 * Load all tasks from the server and then render them.
 */
async function loadTasks() {
    try {
        const res = await fetch(`${API_URL}/tasks`);
        const tasks: Task[] = await res.json();
        allTasks = tasks;
        renderTasks();
    } catch (err) {
        console.error("LOAD ERROR:", err);
    }
}

/**
 * Render tasks according to filter + sort options.
 */
function renderTasks() {
    const list = document.getElementById("taskList") as HTMLUListElement;
    const empty = document.getElementById("emptyState") as HTMLParagraphElement;

    list.innerHTML = "";

    // 1. Filter tasks
    let visible = allTasks.slice();
    if (currentFilter === "active") {
        visible = visible.filter((t) => !t.completed);
    } else if (currentFilter === "completed") {
        visible = visible.filter((t) => t.completed);
    }

    // 2. Sort tasks
    visible.sort((a, b) => {
        switch (currentSort) {
            case "newest":
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            case "oldest":
                return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            case "az":
                return a.title.localeCompare(b.title);
            case "za":
                return b.title.localeCompare(a.title);
            default:
                return 0;
        }
    });

    // 3. Render each task
    visible.forEach((task) => {
        const li = document.createElement("li");

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
            toggleTask(task.id, checkbox.checked);
        });

        // Main text
        const main = document.createElement("div");
        main.classList.add("task-main");

        const titleSpan = document.createElement("span");
        titleSpan.classList.add("task-title");
        if (task.completed) {
            titleSpan.classList.add("completed");
        }
        titleSpan.textContent = task.title;

        const meta = document.createElement("span");
        meta.classList.add("task-meta");
        const date = new Date(task.createdAt);
        meta.textContent = `ID: ${task.id} • Created: ${date.toLocaleString()}`;

        main.appendChild(titleSpan);
        main.appendChild(meta);

        // Actions
        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("btn", "btn-danger");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(main);
        li.appendChild(actions);

        list.appendChild(li);
    });

    // 4. Empty state
    empty.style.display = visible.length === 0 ? "block" : "none";
}

/**
 * Create a new task.
 */
async function addTask(text: string) {
    if (!text.trim()) return;

    await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: text.trim() })
    });

    await loadTasks();
}

/**
 * Delete a task.
 */
async function deleteTask(id: number) {
    await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
    await loadTasks();
}

/**
 * Toggle completed / not completed.
 */
async function toggleTask(id: number, done: boolean) {
    await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: done })
    });

    await loadTasks();
}

/**
 * Ask the server for status (time + counts).
 */
async function checkStatus() {
    const statusOutput = document.getElementById("statusOutput") as HTMLDivElement;
    const dot = statusOutput.querySelector(".status-dot") as HTMLSpanElement;
    const msgSpan = statusOutput.querySelector(".status-message") as HTMLSpanElement;
    const tasksSpan = document.getElementById("statusTasks") as HTMLSpanElement;
    const completedSpan = document.getElementById("statusCompleted") as HTMLSpanElement;
    const uptimeSpan = document.getElementById("statusUptime") as HTMLSpanElement;

    try {
        const res = await fetch(`${API_URL}/status`);
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data: StatusResponse = await res.json();

        // Mark dot as OK
        dot.classList.remove("status-dot--error", "status-dot--unknown");
        dot.classList.add("status-dot--ok");

        msgSpan.textContent = data.message || "TaskLink API is running";

        tasksSpan.textContent = `Tasks: ${data.totalTasks}`;
        completedSpan.textContent = `Completed: ${data.completedTasks}`;
        uptimeSpan.textContent = `Uptime: ${data.uptimeSeconds.toFixed(1)}s`;
    } catch (err) {
        console.error("STATUS ERROR:", err);

        dot.classList.remove("status-dot--ok", "status-dot--unknown");
        dot.classList.add("status-dot--error");

        msgSpan.textContent = "Error: could not reach server";
    }
}

/**
 * Set up form, filters, sort, theme toggle.
 */
function setup() {
    // Add task form
    const form = document.getElementById("taskForm") as HTMLFormElement;
    const input = document.getElementById("taskText") as HTMLInputElement;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        addTask(input.value);
        input.value = "";
    });

    // Filter
    const filterSelect = document.getElementById("filterSelect") as HTMLSelectElement;
    filterSelect.addEventListener("change", () => {
        currentFilter = filterSelect.value as Filter;
        renderTasks();
    });

    // Sort
    const sortSelect = document.getElementById("sortSelect") as HTMLSelectElement;
    sortSelect.addEventListener("change", () => {
        currentSort = sortSelect.value as SortMode;
        renderTasks();
    });

    // Theme toggle
    const themeToggle = document.getElementById("themeToggle") as HTMLButtonElement;
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const dark = document.body.classList.contains("dark");
        themeToggle.textContent = dark ? "☀️ Light mode" : "🌙 Dark mode";
    });

    // Initial label
    const dark = document.body.classList.contains("dark");
    themeToggle.textContent = dark ? "☀️ Light mode" : "🌙 Dark mode";

    // Status button
    const statusBtn = document.getElementById("checkStatusBtn") as HTMLButtonElement;
    statusBtn.addEventListener("click", checkStatus);
}

/**
 * Run when page loads.
 */
document.addEventListener("DOMContentLoaded", () => {
    setup();
    loadTasks();
    checkStatus();
});
