const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
window.addEventListener("DOMContentLoaded", loadTasks);

// Add Task
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    addTask();
  }
});

function addTask(){

  const taskText = taskInput.value.trim();

  // Empty validation
  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  createTask(taskText);

  saveTask(taskText);

  taskInput.value = "";
}

// Create Task
function createTask(taskText){

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Delete</button>
  `;

  // Complete task
  li.addEventListener("click", function(e){

    if(e.target.tagName !== "BUTTON"){
      li.classList.toggle("completed");
    }
  });

  // Delete task
  li.querySelector(".delete-btn").addEventListener("click", function(){

    li.remove();

    deleteTask(taskText);
  });

  taskList.appendChild(li);
}

// Save task
function saveTask(task){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks(){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    createTask(task);
  });
}

// Delete task
function deleteTask(taskText){

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.filter(task => task !== taskText);

  localStorage.setItem("tasks", JSON.stringify(tasks));
}