const input = document.getElementById("taskInput");
const dateInput = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    let completed = tasks.filter(t => t.done).length;

    document.getElementById("total").textContent = tasks.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("remaining").textContent =
        tasks.length - completed;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.done) li.classList.add("done");

        const info = document.createElement("div");
        info.className = "task-info";

        const name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.text;

        info.appendChild(name);

        if (task.date) {
            const date = document.createElement("small");
            date.className = "task-date";
            date.textContent = "Due: " + task.date;
            info.appendChild(date);
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const doneBtn = document.createElement("button");
        doneBtn.textContent = task.done ? "Undo" : "Done";

        doneBtn.onclick = () => {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            renderTasks();
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";

        editBtn.onclick = () => {
            const newText = prompt("Edit your task:", task.text);

            if (newText === null || !newText.trim()) return;

            tasks[index].text = newText.trim();
            saveTasks();
            renderTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        actions.append(doneBtn, editBtn, deleteBtn);
        li.append(info, actions);
        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {
    const text = input.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        date: dateInput.value,
        done: false
    });

    input.value = "";
    dateInput.value = "";

    saveTasks();
    renderTasks();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", event => {
    if (event.key === "Enter") addTask();
});

renderTasks();