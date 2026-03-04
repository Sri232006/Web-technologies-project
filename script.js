function addTask(){

  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if(taskText === "") return;

  let li = document.createElement("li");

  li.innerHTML = `
    <span class="task">${taskText}</span>
    <div>
      <button onclick="toggleTask(this)">✔</button>
      <span class="delete" onclick="deleteTask(this)">❌</span>
    </div>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function deleteTask(element){
  element.parentElement.parentElement.remove();
}

function toggleTask(element){
  let task = element.parentElement.parentElement.querySelector(".task");
  task.classList.toggle("completed");
}