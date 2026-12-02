const taskForm = document.getElementById("task-data");
const input = document.getElementById("input-field");
const taskList = document.getElementById("task-list");
const totalTasks = document.getElementById("total-count");
const themBtn = document.querySelector("#theam-btn");
const rootContainer = document.querySelector(".container");
const body = document.querySelector("body");
let taskListArray = [];

function toggleTask(id) {
  taskListArray = taskListArray.map((task) =>
    task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
  );
  displayTaskList();
}

function deleteTask(id) {
  taskListArray = taskListArray.filter((task) => task.id !== id);
  displayTaskList();
}

function displayTaskList() {
  taskList.innerHTML = "";
  for (let task of taskListArray) {
    const tasks = document.createElement("div");
    tasks.className = "task-item-list";
    const div = document.createElement("div");
    div.className = "inner-container";
    const inputCheckbox = document.createElement("input");
    inputCheckbox.type = "checkbox";
    inputCheckbox.checked = task.isCompleted;
    inputCheckbox.id = task.id;
    inputCheckbox.addEventListener("change", () => {
      toggleTask(task.id);
    });
    const span = document.createElement("span");
    span.textContent = task.taskText;
    span.className = `${task.isCompleted ? "task-complected" : ""}`;
    div.appendChild(inputCheckbox);
    div.appendChild(span);
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => deleteTask(task.id));
    tasks.appendChild(div);
    tasks.appendChild(deleteButton);

    taskList.appendChild(tasks);
    // let taskItem = document.createElement("div");
    // taskItem.className = "task-item-list";
    // taskItem.textContent = `${task.id}. ${task.taskText}`;
    // taskList.appendChild(taskItem);
  }
  totalTasks.textContent = `Total tasks: ${taskListArray.length}`;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputValue = input.value;
  if (inputValue === "") {
    alert("Please Add Some Text in the Field");
    return;
  }

  const taskDetails = {
    id: Date.now(),
    taskText: inputValue,
    isCompleted: false,
  };
  taskListArray.push(taskDetails);
  input.value = "";
  displayTaskList();
});

// let theam = "light";

themBtn.addEventListener("click", () => {
  rootContainer.classList.toggle("dark-mode");
  body.classList.toggle("dark-mode");
  // theam = theam === "light" ? "dark" : "light";
  // if (theam === "dark") {
  //   rootContainer.classList.add("dark-mode");
  //   body.classList.add("dark-mode");
  // } else {
  //   rootContainer.classList.remove("dark-mode");
  //   body.classList.remove("dark-mode");
  // }
});

localStorage.setItem("username", "John");
localStorage.setItem("age", 20);
