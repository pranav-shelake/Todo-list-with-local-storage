document.addEventListener("DOMContentLoaded", () => {

  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || []   // for storing tasks as array, json used to conver string to array

  tasks.forEach(task => renderTask(task))

  addTaskButton.addEventListener('click', () => {
    const taskText = todoInput.value.trim()        // to remove extra spaces after sentence

    if (taskText === "") return;

    // giving properties to new tasks
    const newTask = {
      id : Date.now(),
      text : taskText,
      completed : false
    }

    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);

    todoInput.value = "";   // clear input

    console.log(tasks);
  })

  // to see output on screen by adding in HTML ...  (Render task)
  function renderTask (task){
    const li = document.createElement("li")
    li.setAttribute("data-id", task.id)       
    
    if (task.completed) li.classList.add("completed");
    
    li.innerHTML =                            // writing in HTML
    `<span>${task.text}</span>
    <button> Delete </button>              
    `;

    li.addEventListener("click", (e) => {
        if(e.target.tagName === "BUTTON") return;
        task.completed = !task.completed
        li.classList.toggle("completed")
        saveTasks()
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();      // it will work to --> not "toggle"  (toggle of for whole li)
      tasks = tasks.filter((t) => t.id !== task.id)
      li.remove();
      saveTasks();
    })  

    todoList.appendChild(li);
  }

  // saving tasks to the local storage... from task[] array...
  function saveTasks (){
    localStorage.setItem("tasks", JSON.stringify(tasks))  
  }

})
 
