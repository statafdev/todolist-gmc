let tasks = [];

const inputField = document.getElementById("task-input");
const addButton = document.getElementById("add-task");
const removeLast = document.getElementById("remove-last");
const taskList = document.getElementById("task-list");

addButton.addEventListener("click", function () {
  const text = inputField.value.trim();
  if (text == "") return;

  tasks.push(text);

  renderTasks();
});

removeLast.addEventListener("click", removeLastTask);

function renderTasks() {
  inputField.value = "";
  taskList.innerHTML = tasks.map((el, idx) => {
    const htmlEl = `<li>
            <span>${el}</span>
            <button class="remove-task" onclick="removeSpecificTask(${idx})">Remove</button>
        </li>`;
    return htmlEl;
  });
}

function removeSpecificTask(idx) {
  tasks.splice(idx, 1);
  renderTasks();
}

function removeLastTask() {
  tasks.pop();
  renderTasks();
}
