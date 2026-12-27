// Getting HTML Elements

const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const themeToggle = document.getElementById("themeToggle");


// Getting tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "All";


// Save Tasks

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Add New Task

function addTask() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {

        alert("Please enter a task!");

        return;

    }

    const newTask = {

        id: Date.now(),

        name: taskName,

        category: categoryInput.value,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();

}


// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    let filteredTasks = tasks.filter(task => {

        const matchesSearch = task.name
            .toLowerCase()
            .includes(searchValue);

        const matchesFilter =
            currentFilter === "All" ||
            (currentFilter === "Active" && !task.completed) ||
            (currentFilter === "Completed" && task.completed);

        return matchesSearch && matchesFilter;

    });


    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <p class="empty-message">No tasks found!</p>
        `;

    }


    filteredTasks.forEach(task => {

        const taskCard = document.createElement("div");

        taskCard.className = "task-card";


        taskCard.innerHTML = `

            <div class="task-info ${task.completed ? "completed" : ""}">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                >

                <div class="task-details">

                    <h3></h3>

                    <span></span>

                </div>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTask(${task.id})"
            >
                Delete
            </button>

        `;

        taskCard.querySelector("h3").textContent = task.name;

        taskCard.querySelector("span").textContent = task.category;

        taskList.appendChild(taskCard);

    });


    updateStats();

}


// Mark Task as Completed

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();

    displayTasks();

}


// Delete Task

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();

}


// Update Statistics

function updateStats() {

    totalTasks.textContent = tasks.length;

    activeTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

}


// Search Tasks

searchInput.addEventListener("input", displayTasks);


// Filter Tasks

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        displayTasks();

    });

});


// Add Button Event

addBtn.addEventListener("click", addTask);


// Add Task using Enter Key

taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        addTask();

    }

});


// Dark and Light Mode

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("theme", isDark ? "dark" : "light");

});


// Load Saved Theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";

}


// Display Saved Tasks when Page Loads

displayTasks();

