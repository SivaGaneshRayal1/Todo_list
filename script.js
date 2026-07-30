
let editTaskId = null;

function opensidebar() {
    document.getElementById("sidebar").style.width = "250px";
}
function closesidebar() {
    document.getElementById("sidebar").style.width = "0px";
}
function opennewtaskform() {
    editTaskId = null;
    document.getElementById("newtaskform").reset();
    document.getElementById("newtaskoverlay").style.display = "flex";
}
function closenewtaskform() {
    document.getElementById("newtaskoverlay").style.display = "none";
}


let tasksArray = JSON.parse(localStorage.getItem("tasks")) || [];


function Task(title, description, deadline) {

    this.id = Date.now();
    this.title = title;
    this.description = description;
    this.deadline = deadline;
    this.completed = false;

}


const taskform = document.getElementById("newtaskform");
const taskcontainer = document.getElementById("task-grid");
const taskoverlay = document.getElementById("newtaskoverlay");


taskform.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = document.getElementById("tasktitle").value;
    const description = document.getElementById("taskdescription").value;
    const deadline = document.getElementById("taskdate").value;


    if (editTaskId != null) {

        const tasktoEdit = tasksArray.find(t => t.id == editTaskId);

        if (tasktoEdit) {

            tasktoEdit.title = title;
            tasktoEdit.description = description;
            tasktoEdit.deadline = deadline;

        }

        editTaskId = null;

    }

    else {

        const newtask = new Task(title, description, deadline);
        tasksArray.push(newtask);

    }

    localStorage.setItem("tasks", JSON.stringify(tasksArray));


    displaytasks();

    taskoverlay.style.display = "none";

    taskform.reset();

});

function displaytasks() {

    taskcontainer.innerHTML = "";

    tasksArray.sort((a,b) => {
        return new Date(a.deadline) - new Date(b.deadline);
    });

    tasksArray.forEach((ele, index) => {

        const taskelement = document.createElement("div");

        taskelement.classList.add("task-card");

        taskelement.innerHTML = `
            <div class="task-card-header">
                <h3>${ele.title}</h3>
                <button class="delete-task-btn" onclick="deletetask(${ele.id})" title="Delete Task">×</button>
            </div>
            <p class="task-card-desc">${ele.description || 'No description provided.'}</p>
            <div class="task-card-footer">
                <span class="task-meta-badge">📅 ${ele.deadline}</span>
            </div>
            <div>
                <button class="edit-task-btn" onclick="edittask(${ele.id})">Edit</button>
            </div>

        `;

        taskcontainer.appendChild(taskelement);

    });
}


function deletetask(id) {

    tasksArray = tasksArray.filter(task => task.id != id)
    localStorage.setItem("tasks", JSON.stringify(tasksArray));
    displaytasks();

}

function edittask(id) {

    let currentTask = tasksArray.find(t => t.id === id);

    if (!currentTask) return;

    editTaskId = id;

    document.getElementById("tasktitle").value = currentTask.title;
    document.getElementById("taskdescription").value = currentTask.description;
    document.getElementById("taskdate").value = currentTask.deadline;

    taskoverlay.style.display = "flex";

}

displaytasks();