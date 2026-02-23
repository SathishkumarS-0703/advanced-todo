let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

renderTasks();

addBtn.addEventListener("click", addTask);

document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;
        renderTasks();
    });
});

function addTask() {
    let text = taskInput.value.trim();
    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if(currentFilter === "active") return !task.completed;
        if(currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        let li = document.createElement("li");

        if(task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="toggleTask(${task.id})">✔</button>
                <button onclick="deleteTask(${task.id})">❌</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateCount();
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if(task.id === id) {
            return {...task, completed: !task.completed};
        }
        return task;
    });

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function updateCount() {
    let activeTasks = tasks.filter(task => !task.completed).length;
    taskCount.innerText = `${activeTasks} task(s) remaining`;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}