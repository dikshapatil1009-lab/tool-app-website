let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

displayTasks();

function addTask(){

    let input = document.getElementById("taskInput");

    if(input.value.trim()===""){
        alert("Enter Task");
        return;
    }

    tasks.push({
        text:input.value,
        completed:false
    });

    saveTasks();
    input.value="";
    displayTasks();
}

function displayTasks(){

    let list=document.getElementById("taskList");
    list.innerHTML="";

    let filtered=tasks.filter(task=>{

        if(currentFilter==="active")
            return !task.completed;

        if(currentFilter==="completed")
            return task.completed;

        return true;
    });

    filtered.forEach((task,index)=>{

        let li=document.createElement("li");

        if(task.completed)
            li.classList.add("completed");

        li.innerHTML=`

        <span onclick="toggleComplete(${tasks.indexOf(task)})">
        ${task.text}
        </span>

        <div class="actions">

        <button onclick="editTask(${tasks.indexOf(task)})">
        Edit
        </button>

        <button onclick="deleteTask(${tasks.indexOf(task)})">
        Delete
        </button>

        </div>
        `;

        list.appendChild(li);

    });

}

function toggleComplete(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();
    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    displayTasks();
}

function editTask(index){

    let newTask=prompt("Edit Task",tasks[index].text);

    if(newTask!==null && newTask.trim()!==""){

        tasks[index].text=newTask;

        saveTasks();
        displayTasks();
    }
}

function filterTasks(type){

    currentFilter=type;

    displayTasks();
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}