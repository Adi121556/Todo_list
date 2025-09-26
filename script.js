function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");

  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = function (e) {
    e.stopPropagation();
    li.remove();
  };

  li.textContent = taskText;
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}
