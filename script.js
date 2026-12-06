// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskPriority = document.getElementById("taskPriority");

const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");

const completedTasks = document.getElementById("completedTasks");

const remainingTasks = document.getElementById("remainingTasks");

const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sortSelect");
const dueDate = document.getElementById("dueDate");
// =====================================
// 2. TASKS ARRAY
// =====================================

let tasks = [];
let currentFilter = "all";

function getVisibleTasks() {
    let visibleTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return task.completed === false;
        }

        if (currentFilter === "completed") {
            return task.completed === true;
        }

        return true;
    });

    if (sortSelect.value === "priority") {
        const priorityOrder = {
            high: 3,
            medium: 2,
            low: 1
        };

        visibleTasks.sort(function(a, b) {
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
    }

    if (sortSelect.value === "status") {
        visibleTasks.sort(function(a, b) {
            return Number(a.completed) - Number(b.completed);
        });
    }

    return visibleTasks;
}

// =====================================
// 3. DISPLAY TASKS
// =====================================

function displayTasks() {

    // Clear the previous list
    taskList.innerHTML = "";

    // Get the tasks to display
    const visibleTasks = getVisibleTasks();

    // Check if the list is empty
    if (visibleTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    // Display every task
    visibleTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.className = "task-checkbox";
        checkbox.dataset.id = task.id;

        // Create title
        const title = document.createElement("span");
        title.textContent = task.title;
        title.className = "task-title";
        // Create task dates
const dates = document.createElement("div");

dates.className = "task-dates";

// Creation date
const creationDate = document.createElement("small");

creationDate.textContent =
    "Created: " +
    new Date(task.createdAt).toLocaleDateString("fr-FR");

// Deadline
const deadline = document.createElement("small");

if (task.dueDate) {

    deadline.textContent =
        "Deadline: " +
        new Date(task.dueDate + "T00:00:00")
        .toLocaleDateString("fr-FR");

    // Get today's date in YYYY-MM-DD format
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const todayString = year + "-" + month + "-" + day;

    // Check deadline status
    if (!task.completed && task.dueDate < todayString) {

        deadline.textContent += " - OVERDUE";
        deadline.classList.add("overdue");

    } else if (!task.completed && task.dueDate === todayString) {

        deadline.textContent += " - DUE TODAY";
        deadline.classList.add("due-today");

    } else {

        deadline.classList.add("upcoming");

    }

} else {

    deadline.textContent = "No deadline";

}

dates.appendChild(creationDate);

dates.appendChild(deadline);

        if (task.completed) {
            title.classList.add("completed");
        }

        // Create priority
        const priority = document.createElement("span");
        priority.textContent = task.priority;
        priority.className = "priority " + task.priority;

        // Create delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.id = task.id;

        // Add elements to the task
        li.appendChild(checkbox);

        li.appendChild(title);

        li.appendChild(dates);

        li.appendChild(priority);

        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateStatistics();
}

// =====================================
// 5. COMPLETE A TASK
// =====================================

taskList.addEventListener("change", function(event) {

    // Check if the changed element is a checkbox
    if (event.target.classList.contains("task-checkbox")) {

        // Get the task ID
        const taskId = Number(event.target.dataset.id);

        // Find the corresponding task
        const task = tasks.find(function(task) {

            return task.id === taskId;

        });

        // Update task status
        if (task) {

            task.completed = event.target.checked;
            saveTasks();

        }

        // Refresh the list
        displayTasks();

    }

});
// =====================================
// 6. DELETE A TASK
// =====================================

taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        // Get the task ID
        const taskId = Number(event.target.dataset.id);

        // Get the task HTML element
        const taskElement = event.target.closest(".task-item");

        // Start the delete animation
        taskElement.classList.add("removing");

        // Wait for the animation to finish
        setTimeout(function() {

            // Remove the task from the array
            tasks = tasks.filter(function(task) {
                return task.id !== taskId;
            });

            // Save the updated tasks
            saveTasks();

            // Refresh the list
            displayTasks();

        }, 300);

    }

});
// =====================================
// 4. ADD A NEW TASK
// =====================================

taskForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get the task title
    const title = taskInput.value.trim();

    // Check if the input is empty
    if (title === "") {

        alert("Please enter a task!");

        return;

    }

    // Create a new task object
    const newTask = {

    id: Date.now(),

    title: title,

    priority: taskPriority.value,

    completed: false,

    createdAt: new Date().toISOString(),

    dueDate: dueDate.value

    };

    // Add the task to the array
    tasks.push(newTask);
    saveTasks();

    // Display the updated list
    displayTasks();

    // Clear the input
    taskInput.value = "";

    // Reset priority
    taskPriority.value = "medium";
    dueDate.value = "";

});
// =====================================
// 7. UPDATE STATISTICS
// =====================================

function updateStatistics() {

    // Calculate total tasks
    const total = tasks.length;

    // Count completed tasks
    const completed = tasks.filter(function(task) {

        return task.completed === true;

    }).length;

    // Calculate remaining tasks
    const remaining = total - completed;

    // Display statistics
    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    remainingTasks.textContent = remaining;

    // Update task counter
    taskCount.textContent =
        total + (total > 1 ? " tasks" : " task");

}
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });

});
sortSelect.addEventListener("change", function() {
    displayTasks();
});
function saveTasks() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("taskflowTasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }
}
loadTasks();
displayTasks();
// CLEAR COMPLETED TASKS
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

clearCompletedBtn.addEventListener("click", function () {

    const completedCount = tasks.filter(task => task.completed).length;

    if (completedCount === 0) {
        alert("There are no completed tasks to delete!");
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to delete all completed tasks?"
    );

    if (confirmation) {
        tasks = tasks.filter(task => !task.completed);

        saveTasks();
        displayTasks();
    }
});

