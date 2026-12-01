const taskForm = document.getElementById("task-data");
const input = document.getElementById("input-field");
const taskList = document.getElementById("task-list");

const taskListArray = [];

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
    const span = document.createElement("span");
    span.textContent = task.taskText;
    div.appendChild(inputCheckbox);
    div.appendChild(span);
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    tasks.appendChild(div);
    tasks.appendChild(deleteButton);
    taskList.appendChild(tasks);
    // let taskItem = document.createElement("div");
    // taskItem.className = "task-item-list";
    // taskItem.textContent = `${task.id}. ${task.taskText}`;
    // taskList.appendChild(taskItem);
  }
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
