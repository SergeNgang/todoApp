const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("my-add-btn");
const todoList = document.getElementById("todo-list");
const todoDate = document.getElementById("todo-date");
function addTask() {
  
    if(todoInput.value == ''){
        alert('Please enter a task!');
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=todoInput.value;

        if(todoDate.value !== ''){
            let small=document.createElement("small");
            small.className = "due-date";
            small.innerHTML=(" " + "(Due:"+ todoDate.value +")");
            li.appendChild(small);
        }
        todoList.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    todoInput.value = '';
    todoDate.value = '';
    saveTasks();
}

todoList.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveTasks();
    }
    else if (e.target.tagName === "SMALL") {
        e.target.parentElement.classList.toggle("checked");
        saveTasks();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveTasks();
    }
}, false);

function saveTasks() {
    localStorage.setItem("tasks", todoList.innerHTML);
}

function loadTasks() {
    const tasks = localStorage.getItem("tasks");
    if (tasks) {
        todoList.innerHTML = tasks;
    }
}

loadTasks();
